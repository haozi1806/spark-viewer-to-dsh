/**
 * A dependency-free reader for spark's protobuf payloads.
 *
 * Only the fields the sidebar viewer needs are materialized. The protobuf wire
 * format and message numbers come from spark-viewer's proto/spark.proto
 * (GPL-3.0). This decoder is an independent, minimal implementation.
 */

export class SparkPayloadError extends Error {
  constructor(message) {
    super(message)
    this.name = 'SparkPayloadError'
  }
}

class WireReader {
  constructor(bytes, start = 0, end = bytes.length) {
    this.bytes = bytes
    this.pos = start
    this.end = end
  }

  get eof() {
    return this.pos >= this.end
  }

  uint32() {
    let value = 0
    let shift = 0
    while (shift < 35) {
      if (this.pos >= this.end) throw new SparkPayloadError('truncated protobuf varint')
      const byte = this.bytes[this.pos++]
      value += (byte & 0x7f) * 2 ** shift
      if ((byte & 0x80) === 0) return value >>> 0
      shift += 7
    }
    throw new SparkPayloadError('malformed protobuf varint')
  }

  int32() {
    let value = 0n
    let shift = 0n
    while (shift < 70n) {
      if (this.pos >= this.end) throw new SparkPayloadError('truncated protobuf varint')
      const byte = this.bytes[this.pos++]
      value |= BigInt(byte & 0x7f) << shift
      if ((byte & 0x80) === 0) return Number(BigInt.asIntN(32, value))
      shift += 7n
    }
    throw new SparkPayloadError('malformed protobuf varint')
  }

  int64() {
    let value = 0n
    let shift = 0n
    while (shift < 70n) {
      if (this.pos >= this.end) throw new SparkPayloadError('truncated protobuf varint')
      const byte = this.bytes[this.pos++]
      value |= BigInt(byte & 0x7f) << shift
      if ((byte & 0x80) === 0) return Number(BigInt.asIntN(64, value))
      shift += 7n
    }
    throw new SparkPayloadError('malformed protobuf varint')
  }

  double() {
    if (this.pos + 8 > this.end) throw new SparkPayloadError('truncated protobuf double')
    const view = new DataView(this.bytes.buffer, this.bytes.byteOffset + this.pos, 8)
    this.pos += 8
    return view.getFloat64(0, true)
  }

  sub() {
    const length = this.uint32()
    const start = this.pos
    const end = start + length
    if (end > this.end) throw new SparkPayloadError('truncated protobuf message')
    this.pos = end
    return new WireReader(this.bytes, start, end)
  }

  skip(wireType) {
    switch (wireType) {
      case 0:
        this.uint32()
        return
      case 1:
        if (this.pos + 8 > this.end) throw new SparkPayloadError('truncated protobuf value')
        this.pos += 8
        return
      case 2: {
        const length = this.uint32()
        if (this.pos + length > this.end) throw new SparkPayloadError('truncated protobuf value')
        this.pos += length
        return
      }
      case 3: {
        // Deprecated proto2 groups can survive inside unknown fields.
        while (!this.eof) {
          const tag = this.uint32()
          const wireType = tag & 7
          if (wireType === 4) return
          this.skip(wireType)
        }
        throw new SparkPayloadError('unterminated protobuf group')
      }
      case 4:
        return
      case 5:
        if (this.pos + 4 > this.end) throw new SparkPayloadError('truncated protobuf value')
        this.pos += 4
        return
      default:
        throw new SparkPayloadError(`unsupported protobuf wire type ${wireType}`)
    }
  }

}

/**
 * Decode a length-prefixed string without allocating a second reader.
 * Kept separate from WireReader.string() so the hot path allocates once.
 */
function readString(reader) {
  const length = reader.uint32()
  if (reader.pos + length > reader.end) throw new SparkPayloadError('truncated protobuf string')
  const start = reader.pos
  reader.pos += length
  return textDecoder.decode(reader.bytes.subarray(start, start + length))
}

function readBytes(reader) {
  const length = reader.uint32()
  if (reader.pos + length > reader.end) throw new SparkPayloadError('truncated protobuf bytes')
  const start = reader.pos
  reader.pos += length
  return reader.bytes.subarray(start, start + length)
}

const textDecoder = new TextDecoder('utf-8')

/** Read a packed or unpacked repeated int32/int64 field. */
function readRepeatedNumbers(reader, wireType, readOne) {
  if (wireType === 2) {
    const sub = reader.sub()
    const values = []
    while (!sub.eof) values.push(readOne(sub))
    return values
  }
  return [readOne(reader)]
}

/** Read a packed or unpacked repeated double field. */
function readRepeatedDoubles(reader, wireType) {
  if (wireType === 2) {
    const sub = reader.sub()
    const values = []
    while (!sub.eof) values.push(sub.double())
    return values
  }
  return [reader.double()]
}

function sum(values) {
  let total = 0
  for (const value of values) total += value
  return total
}

// ---------------------------------------------------------------------------
// Shared spark metadata messages
// ---------------------------------------------------------------------------

function decodeUser(reader) {
  const user = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 0) user.type = reader.int32()
    else if (field === 2 && wire === 2) user.name = readString(reader)
    else if (field === 3 && wire === 2) user.uniqueId = readString(reader)
    else reader.skip(wire)
  }
  return user
}

function decodePlatform(reader) {
  const platform = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 0) platform.type = reader.int32()
    else if (field === 2 && wire === 2) platform.name = readString(reader)
    else if (field === 3 && wire === 2) platform.version = readString(reader)
    else if (field === 4 && wire === 2) platform.minecraftVersion = readString(reader)
    else if (field === 7 && wire === 0) platform.sparkVersion = reader.int32()
    else if (field === 8 && wire === 2) platform.brand = readString(reader)
    else reader.skip(wire)
  }
  return platform
}

function decodeRollingAverage(reader) {
  const average = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 1) average.mean = reader.double()
    else if (field === 2 && wire === 1) average.max = reader.double()
    else if (field === 3 && wire === 1) average.min = reader.double()
    else if (field === 4 && wire === 1) average.median = reader.double()
    else if (field === 5 && wire === 1) average.percentile95 = reader.double()
    else reader.skip(wire)
  }
  return average
}

function decodeMemoryUsage(reader) {
  const usage = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 0) usage.used = reader.int64()
    else if (field === 2 && wire === 0) usage.committed = reader.int64()
    else if (field === 3 && wire === 0) usage.init = reader.int64()
    else if (field === 4 && wire === 0) usage.max = reader.int64()
    else reader.skip(wire)
  }
  return usage
}

function decodeGc(reader) {
  const gc = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 0) gc.total = reader.int64()
    else if (field === 2 && wire === 1) gc.avgTime = reader.double()
    else if (field === 3 && wire === 1) gc.avgFrequency = reader.double()
    else reader.skip(wire)
  }
  return gc
}

function decodeMemoryPool(reader) {
  const pool = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 2) pool.name = readString(reader)
    else if (field === 2 && wire === 2) pool.usage = decodeMemoryUsage(reader.sub())
    else if (field === 3 && wire === 2) pool.collectionUsage = decodeMemoryUsage(reader.sub())
    else reader.skip(wire)
  }
  return pool
}

function decodeMap(reader, decodeValue) {
  let key
  let value
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1) {
      if (wire === 2) key = readString(reader)
      else if (wire === 0) key = String(reader.int64())
      else reader.skip(wire)
    } else if (field === 2 && wire === 2) {
      value = decodeValue(reader.sub())
    } else {
      reader.skip(wire)
    }
  }
  return [key, value]
}

function decodeStringValue(reader) {
  return textDecoder.decode(reader.bytes.subarray(reader.pos, reader.end))
}

function decodeStringIntMap(reader) {
  let key
  let value
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 2) key = readString(reader)
    else if (field === 2 && wire === 0) value = reader.int32()
    else reader.skip(wire)
  }
  return [key, value]
}

function decodeSource(reader) {
  const source = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 2) source.name = readString(reader)
    else if (field === 2 && wire === 2) source.version = readString(reader)
    else if (field === 5 && wire === 0) source.builtIn = reader.int32() !== 0
    else reader.skip(wire)
  }
  return source
}

function decodeWorldStatistics(reader) {
  const world = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 0) world.totalEntities = reader.int32()
    else if (field === 2 && wire === 2) {
      const [key, value] = decodeStringIntMap(reader.sub())
      if (key !== undefined && value !== undefined) (world.entityCounts ??= {})[key] = value
    } else reader.skip(wire)
  }
  return world
}

function decodePlatformStatistics(reader) {
  const stats = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 2) {
      const memory = {}
      const memoryReader = reader.sub()
      while (!memoryReader.eof) {
        const memoryTag = memoryReader.uint32()
        const memoryField = memoryTag >>> 3
        const memoryWire = memoryTag & 7
        if (memoryField === 1 && memoryWire === 2) memory.heap = decodeMemoryUsage(memoryReader.sub())
        else if (memoryField === 2 && memoryWire === 2) memory.nonHeap = decodeMemoryUsage(memoryReader.sub())
        else if (memoryField === 3 && memoryWire === 2) (memory.pools ??= []).push(decodeMemoryPool(memoryReader.sub()))
        else memoryReader.skip(memoryWire)
      }
      stats.memory = memory
    } else if (field === 2 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeGc)
      if (key !== undefined && value !== undefined) (stats.gc ??= {})[key] = value
    } else if (field === 3 && wire === 0) stats.uptime = reader.int64()
    else if (field === 4 && wire === 2) {
      const tps = {}
      const tpsReader = reader.sub()
      while (!tpsReader.eof) {
        const tpsTag = tpsReader.uint32()
        const tpsField = tpsTag >>> 3
        const tpsWire = tpsTag & 7
        if (tpsField === 1 && tpsWire === 1) tps.last1m = tpsReader.double()
        else if (tpsField === 2 && tpsWire === 1) tps.last5m = tpsReader.double()
        else if (tpsField === 3 && tpsWire === 1) tps.last15m = tpsReader.double()
        else if (tpsField === 4 && tpsWire === 0) tps.gameTargetTps = tpsReader.int32()
        else tpsReader.skip(tpsWire)
      }
      stats.tps = tps
    } else if (field === 5 && wire === 2) {
      const mspt = {}
      const msptReader = reader.sub()
      while (!msptReader.eof) {
        const msptTag = msptReader.uint32()
        const msptField = msptTag >>> 3
        const msptWire = msptTag & 7
        if (msptField === 1 && msptWire === 2) mspt.last1m = decodeRollingAverage(msptReader.sub())
        else if (msptField === 2 && msptWire === 2) mspt.last5m = decodeRollingAverage(msptReader.sub())
        else if (msptField === 3 && msptWire === 0) mspt.gameMaxIdealMspt = msptReader.int32()
        else msptReader.skip(msptWire)
      }
      stats.mspt = mspt
    } else if (field === 6 && wire === 2) {
      const ping = {}
      const pingReader = reader.sub()
      while (!pingReader.eof) {
        const pingTag = pingReader.uint32()
        const pingField = pingTag >>> 3
        const pingWire = pingTag & 7
        if (pingField === 1 && pingWire === 2) ping.last15m = decodeRollingAverage(pingReader.sub())
        else pingReader.skip(pingWire)
      }
      stats.ping = ping
    } else if (field === 7 && wire === 0) stats.playerCount = reader.int64()
    else if (field === 8 && wire === 2) stats.world = decodeWorldStatistics(reader.sub())
    else if (field === 9 && wire === 0) stats.onlineMode = reader.int32()
    else reader.skip(wire)
  }
  return stats
}

function decodeSystemStatistics(reader) {
  const stats = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 2) {
      const cpu = {}
      const cpuReader = reader.sub()
      while (!cpuReader.eof) {
        const cpuTag = cpuReader.uint32()
        const cpuField = cpuTag >>> 3
        const cpuWire = cpuTag & 7
        if (cpuField === 1 && cpuWire === 0) cpu.threads = cpuReader.int32()
        else if (cpuField === 4 && cpuWire === 2) cpu.modelName = readString(cpuReader)
        else if (cpuField === 2 && cpuWire === 2) {
          const usage = {}
          const usageReader = cpuReader.sub()
          while (!usageReader.eof) {
            const usageTag = usageReader.uint32()
            const usageField = usageTag >>> 3
            const usageWire = usageTag & 7
            if (usageField === 1 && usageWire === 1) usage.last1m = usageReader.double()
            else if (usageField === 2 && usageWire === 1) usage.last15m = usageReader.double()
            else usageReader.skip(usageWire)
          }
          cpu.processUsage = usage
        } else if (cpuField === 3 && cpuWire === 2) {
          const usage = {}
          const usageReader = cpuReader.sub()
          while (!usageReader.eof) {
            const usageTag = usageReader.uint32()
            const usageField = usageTag >>> 3
            const usageWire = usageTag & 7
            if (usageField === 1 && usageWire === 1) usage.last1m = usageReader.double()
            else if (usageField === 2 && usageWire === 1) usage.last15m = usageReader.double()
            else usageReader.skip(usageWire)
          }
          cpu.systemUsage = usage
        } else cpuReader.skip(cpuWire)
      }
      stats.cpu = cpu
    } else if (field === 2 && wire === 2) {
      const memory = {}
      const memoryReader = reader.sub()
      while (!memoryReader.eof) {
        const memoryTag = memoryReader.uint32()
        const memoryField = memoryTag >>> 3
        const memoryWire = memoryTag & 7
        if ((memoryField === 1 || memoryField === 2) && memoryWire === 2) {
          const pool = {}
          const poolReader = memoryReader.sub()
          while (!poolReader.eof) {
            const poolTag = poolReader.uint32()
            if ((poolTag >>> 3) === 1 && (poolTag & 7) === 0) pool.used = poolReader.int64()
            else if ((poolTag >>> 3) === 2 && (poolTag & 7) === 0) pool.total = poolReader.int64()
            else poolReader.skip(poolTag & 7)
          }
          memory[memoryField === 1 ? 'physical' : 'swap'] = pool
        } else memoryReader.skip(memoryWire)
      }
      stats.memory = memory
    } else if (field === 3 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeGc)
      if (key !== undefined && value !== undefined) (stats.gc ??= {})[key] = value
    } else if (field === 4 && wire === 2) {
      const disk = {}
      const diskReader = reader.sub()
      while (!diskReader.eof) {
        const diskTag = diskReader.uint32()
        if ((diskTag >>> 3) === 1 && (diskTag & 7) === 0) disk.used = diskReader.int64()
        else if ((diskTag >>> 3) === 2 && (diskTag & 7) === 0) disk.total = diskReader.int64()
        else diskReader.skip(diskTag & 7)
      }
      stats.disk = disk
    } else if (field === 5 && wire === 2) {
      const os = {}
      const osReader = reader.sub()
      while (!osReader.eof) {
        const osTag = osReader.uint32()
        const osField = osTag >>> 3
        const osWire = osTag & 7
        if (osField === 1 && osWire === 2) os.arch = readString(osReader)
        else if (osField === 2 && osWire === 2) os.name = readString(osReader)
        else if (osField === 3 && osWire === 2) os.version = readString(osReader)
        else osReader.skip(osWire)
      }
      stats.os = os
    } else if (field === 6 && wire === 2) {
      const java = {}
      const javaReader = reader.sub()
      while (!javaReader.eof) {
        const javaTag = javaReader.uint32()
        const javaField = javaTag >>> 3
        const javaWire = javaTag & 7
        if (javaField === 1 && javaWire === 2) java.vendor = readString(javaReader)
        else if (javaField === 2 && javaWire === 2) java.version = readString(javaReader)
        else if (javaField === 3 && javaWire === 2) java.vendorVersion = readString(javaReader)
        else if (javaField === 4 && javaWire === 2) java.vmArgs = readString(javaReader)
        else javaReader.skip(javaWire)
      }
      stats.java = java
    } else if (field === 7 && wire === 0) stats.uptime = reader.int64()
    else if (field === 8 && wire === 2) {
      // Network history is not needed by this viewer; still consume the message.
      reader.skip(2)
    } else if (field === 9 && wire === 2) {
      const jvm = {}
      const jvmReader = reader.sub()
      while (!jvmReader.eof) {
        const jvmTag = jvmReader.uint32()
        const jvmField = jvmTag >>> 3
        const jvmWire = jvmTag & 7
        if (jvmField === 1 && jvmWire === 2) jvm.name = readString(jvmReader)
        else if (jvmField === 2 && jvmWire === 2) jvm.vendor = readString(jvmReader)
        else if (jvmField === 3 && jvmWire === 2) jvm.version = readString(jvmReader)
        else jvmReader.skip(jvmWire)
      }
      stats.jvm = jvm
    } else reader.skip(wire)
  }
  return stats
}

function decodeThreadDumper(reader) {
  const dumper = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 0) dumper.type = reader.int32()
    else if (field === 2) dumper.ids = readRepeatedNumbers(reader, wire, sub => sub.int64())
    else if (field === 3 && wire === 2) (dumper.patterns ??= []).push(readString(reader))
    else reader.skip(wire)
  }
  return dumper
}

function decodeDataAggregator(reader) {
  const aggregator = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 0) aggregator.type = reader.int32()
    else if (field === 2 && wire === 0) aggregator.threadGrouper = reader.int32()
    else if (field === 3 && wire === 0) aggregator.tickLengthThreshold = reader.int64()
    else if (field === 4 && wire === 0) aggregator.numberOfIncludedTicks = reader.int32()
    else reader.skip(wire)
  }
  return aggregator
}

function decodeSamplerMetadata(reader) {
  const metadata = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 2) metadata.user = decodeUser(reader.sub())
    else if (field === 2 && wire === 0) metadata.startTime = reader.int64()
    else if (field === 3 && wire === 0) metadata.interval = reader.int32()
    else if (field === 4 && wire === 2) metadata.threadDumper = decodeThreadDumper(reader.sub())
    else if (field === 5 && wire === 2) metadata.dataAggregator = decodeDataAggregator(reader.sub())
    else if (field === 6 && wire === 2) metadata.comment = readString(reader)
    else if (field === 7 && wire === 2) metadata.platform = decodePlatform(reader.sub())
    else if (field === 8 && wire === 2) metadata.platformStatistics = decodePlatformStatistics(reader.sub())
    else if (field === 9 && wire === 2) metadata.systemStatistics = decodeSystemStatistics(reader.sub())
    else if (field === 10 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeStringValue)
      if (key !== undefined && value !== undefined) (metadata.serverConfigurations ??= {})[key] = value
    } else if (field === 11 && wire === 0) metadata.endTime = reader.int64()
    else if (field === 12 && wire === 0) metadata.numberOfTicks = reader.int32()
    else if (field === 13 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeSource)
      if (key !== undefined && value !== undefined) (metadata.sources ??= []).push({
        id: key,
        name: value.name ?? key,
        version: value.version ?? '',
        ...(value.builtIn ? { builtIn: true } : {}),
      })
    } else if (field === 14 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeStringValue)
      if (key !== undefined && value !== undefined) (metadata.extraPlatformMetadata ??= {})[key] = value
    } else if (field === 15 && wire === 0) metadata.samplerMode = reader.int32()
    else if (field === 16 && wire === 0) metadata.samplerEngine = reader.int32()
    else if (field === 17 && wire === 2) metadata.samplerEngineVersion = readString(reader)
    else reader.skip(wire)
  }
  return metadata
}

function decodeHealthMetadata(reader) {
  const metadata = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 2) metadata.user = decodeUser(reader.sub())
    else if (field === 2 && wire === 2) metadata.platform = decodePlatform(reader.sub())
    else if (field === 3 && wire === 2) metadata.platformStatistics = decodePlatformStatistics(reader.sub())
    else if (field === 4 && wire === 2) metadata.systemStatistics = decodeSystemStatistics(reader.sub())
    else if (field === 5 && wire === 0) metadata.generatedTime = reader.int64()
    else if (field === 6 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeStringValue)
      if (key !== undefined && value !== undefined) (metadata.serverConfigurations ??= {})[key] = value
    } else if (field === 7 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeSource)
      if (key !== undefined && value !== undefined) (metadata.sources ??= []).push({
        id: key,
        name: value.name ?? key,
        version: value.version ?? '',
        ...(value.builtIn ? { builtIn: true } : {}),
      })
    } else if (field === 8 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeStringValue)
      if (key !== undefined && value !== undefined) (metadata.extraPlatformMetadata ??= {})[key] = value
    } else reader.skip(wire)
  }
  return metadata
}

function decodeWindowStatistics(reader) {
  const window = {}
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 0) window.ticks = reader.int32()
    else if (field === 2 && wire === 1) window.cpuProcess = reader.double()
    else if (field === 3 && wire === 1) window.cpuSystem = reader.double()
    else if (field === 4 && wire === 1) window.tps = reader.double()
    else if (field === 5 && wire === 1) window.msptMedian = reader.double()
    else if (field === 6 && wire === 1) window.msptMax = reader.double()
    else if (field === 7 && wire === 0) window.players = reader.int32()
    else if (field === 8 && wire === 0) window.entities = reader.int32()
    else if (field === 9 && wire === 0) window.tileEntities = reader.int32()
    else if (field === 10 && wire === 0) window.chunks = reader.int32()
    else if (field === 11 && wire === 0) window.startTime = reader.int64()
    else if (field === 12 && wire === 0) window.endTime = reader.int64()
    else if (field === 13 && wire === 0) window.duration = reader.int32()
    else reader.skip(wire)
  }
  return window
}

// ---------------------------------------------------------------------------
// Sampler threads
// ---------------------------------------------------------------------------

function decodeStackTraceNode(reader) {
  const node = { children: [], childrenRefs: [], times: [] }
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 1) node.time = reader.double()
    else if (field === 2 && wire === 2) node.children.push(decodeStackTraceNode(reader.sub()))
    else if (field === 3 && wire === 2) node.className = readString(reader)
    else if (field === 4 && wire === 2) node.methodName = readString(reader)
    else if (field === 5 && wire === 0) node.parentLineNumber = reader.int32()
    else if (field === 6 && wire === 0) node.lineNumber = reader.int32()
    else if (field === 7 && wire === 2) node.methodDesc = readString(reader)
    else if (field === 8) node.times.push(...readRepeatedDoubles(reader, wire))
    else if (field === 9) node.childrenRefs.push(...readRepeatedNumbers(reader, wire, sub => sub.int32()))
    else reader.skip(wire)
  }
  return node
}

function decodeThreadNode(reader) {
  const thread = { children: [], childrenRefs: [], times: [] }
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 2) thread.name = readString(reader)
    else if (field === 2 && wire === 1) thread.time = reader.double()
    else if (field === 3 && wire === 2) thread.children.push(decodeStackTraceNode(reader.sub()))
    else if (field === 4) thread.times.push(...readRepeatedDoubles(reader, wire))
    else if (field === 5) thread.childrenRefs.push(...readRepeatedNumbers(reader, wire, sub => sub.int32()))
    else reader.skip(wire)
  }
  return thread
}

/**
 * Turn spark's flattened node pool into an explicit child-index graph.
 * Handles both the flattened reference format and older directly nested trees.
 */
function normalizeSamplerThreads(decodedThreads) {
  const nodes = []
  const threads = []

  for (const decoded of decodedThreads) {
    const memo = new Map()
    const pool = decoded.children

    const visit = (raw) => {
      if (raw === undefined) return undefined
      const known = memo.get(raw)
      if (known !== undefined) return known
      const time = raw.times.length > 0 ? sum(raw.times) : (raw.time ?? 0)
      const id = nodes.length
      const node = {
        id,
        className: raw.className ?? '',
        methodName: raw.methodName ?? '',
        methodDesc: raw.methodDesc ?? '',
        lineNumber: raw.lineNumber ?? 0,
        parentLineNumber: raw.parentLineNumber ?? 0,
        time,
        children: [],
      }
      nodes.push(node)
      memo.set(raw, id)
      if (raw.childrenRefs.length > 0) {
        node.children = raw.childrenRefs.map(ref => {
          const child = visit(pool[ref])
          return child === undefined ? [] : [child]
        }).flat()
      } else if (raw.children.length > 0) {
        node.children = raw.children.map(child => visit(child)).filter(child => child !== undefined)
      }
      return id
    }

    let roots
    if (decoded.childrenRefs.length > 0) {
      roots = decoded.childrenRefs.map(ref => visit(pool[ref])).filter(id => id !== undefined)
    } else {
      roots = decoded.children.map(child => visit(child)).filter(id => id !== undefined)
    }

    const time = decoded.times.length > 0 ? sum(decoded.times) : (decoded.time ?? 0)
    threads.push({ name: decoded.name ?? 'Thread', time, children: roots })
  }

  return { nodes, threads }
}

// ---------------------------------------------------------------------------
// Top-level payloads
// ---------------------------------------------------------------------------

function decodeSampler(reader) {
  const payload = {
    type: 'sampler',
    metadata: {},
    threads: [],
    classSources: {},
    methodSources: {},
    lineSources: {},
    timeWindows: [],
    timeWindowStatistics: [],
  }
  let rawThreads = []
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 2) payload.metadata = decodeSamplerMetadata(reader.sub())
    else if (field === 2 && wire === 2) {
      const thread = decodeThreadNode(reader.sub())
      rawThreads.push(thread)
    } else if (field === 3 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeStringValue)
      if (key !== undefined && value !== undefined) payload.classSources[key] = value
    } else if (field === 4 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeStringValue)
      if (key !== undefined && value !== undefined) payload.methodSources[key] = value
    } else if (field === 5 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeStringValue)
      if (key !== undefined && value !== undefined) payload.lineSources[key] = value
    } else if (field === 6) payload.timeWindows.push(...readRepeatedNumbers(reader, wire, sub => sub.int32()))
    else if (field === 7 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeWindowStatistics)
      if (key !== undefined && value !== undefined) payload.timeWindowStatistics.push({ key: Number(key), ...value })
    } else reader.skip(wire)
  }
  const { nodes, threads } = normalizeSamplerThreads(rawThreads)
  payload.nodes = nodes
  payload.threads = threads
  return payload
}

function decodeHeap(reader) {
  const payload = { type: 'heap', metadata: {}, entries: [] }
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 2) payload.metadata = decodeHealthMetadata(reader.sub())
    else if (field === 2 && wire === 2) payload.entries.push(decodeHeapEntry(reader.sub()))
    else reader.skip(wire)
  }
  return payload
}

function decodeHeapEntry(reader) {
  const entry = { order: 0, instances: 0, size: 0, type: '' }
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 0) entry.order = reader.int32()
    else if (field === 2 && wire === 0) entry.instances = reader.int32()
    else if (field === 3 && wire === 0) entry.size = reader.int64()
    else if (field === 4 && wire === 2) entry.type = readString(reader)
    else reader.skip(wire)
  }
  return entry
}

function decodeHealth(reader) {
  const payload = { type: 'health', metadata: {}, timeWindowStatistics: [] }
  while (!reader.eof) {
    const tag = reader.uint32()
    const field = tag >>> 3
    const wire = tag & 7
    if (field === 1 && wire === 2) payload.metadata = decodeHealthMetadata(reader.sub())
    else if (field === 2 && wire === 2) {
      const [key, value] = decodeMap(reader.sub(), decodeWindowStatistics)
      if (key !== undefined && value !== undefined) payload.timeWindowStatistics.push({ key: Number(key), ...value })
    } else reader.skip(wire)
  }
  return payload
}

/**
 * Decode a spark report payload.
 * @param {string} contentType response media type
 * @param {Uint8Array} bytes raw protobuf payload
 * @returns decoded report model
 */
export function parseSparkPayload(contentType, bytes) {
  if (!(bytes instanceof Uint8Array)) throw new TypeError('bytes must be a Uint8Array')
  const mediaType = String(contentType ?? '').split(';', 1)[0].trim().toLowerCase()
  const reader = new WireReader(bytes)
  let report
  if (mediaType === 'application/x-spark-sampler') report = decodeSampler(reader)
  else if (mediaType === 'application/x-spark-heap') report = decodeHeap(reader)
  else if (mediaType === 'application/x-spark-health') report = decodeHealth(reader)
  else throw new SparkPayloadError(`unsupported spark content type: ${mediaType || '(missing)'}`)
  // Every decoder consumes the root; junk trailing bytes mean a bad payload.
  if (!reader.eof) throw new SparkPayloadError('unexpected data after the spark payload')
  return report
}

/**
 * Compute the useful overview of a decoded report for tool results.
 * Returns only plain JSON-compatible values.
 */
export function summarizeSparkReport(report) {
  const metadata = report.metadata ?? {}
  const samplerMode = report.type === 'sampler' ? (metadata.samplerMode ?? 0) : undefined
  const summary = {
    type: report.type,
    startTime: metadata.generatedTime ?? metadata.startTime ?? 0,
    durationMs: metadata.endTime !== undefined && metadata.startTime !== undefined
      ? Math.max(0, metadata.endTime - metadata.startTime)
      : undefined,
    samplerMode,
    intervalMs: metadata.interval !== undefined && samplerMode !== 1 ? metadata.interval / 1000 : undefined,
    intervalBytes: samplerMode === 1 ? metadata.interval : undefined,
    platform: metadata.platform
      ? {
          type: metadata.platform.type,
          name: metadata.platform.name,
          version: metadata.platform.version,
          minecraftVersion: metadata.platform.minecraftVersion,
          sparkVersion: metadata.platform.sparkVersion,
        }
      : undefined,
    user: metadata.user?.name,
    sourceCount: metadata.sources?.length ?? 0,
    platformStatistics: metadata.platformStatistics,
    systemStatistics: metadata.systemStatistics
      ? {
          cpu: metadata.systemStatistics.cpu,
          memory: metadata.systemStatistics.memory,
          os: metadata.systemStatistics.os,
          java: metadata.systemStatistics.java,
          jvm: metadata.systemStatistics.jvm,
          uptime: metadata.systemStatistics.uptime,
        }
      : undefined,
  }
  if (report.type === 'sampler') {
    const { nodes, threads } = report
    summary.threadCount = threads.length
    summary.nodeCount = nodes.length
    summary.threads = threads.map(thread => ({
      name: thread.name,
      timeMs: thread.time,
      root: thread.children[0],
      nodeCount: countNodes(thread, nodes),
    }))
    summary.topMethods = topMethods(nodes, threads, 5)
  } else if (report.type === 'heap') {
    summary.entryCount = report.entries.length
    summary.heapBytes = report.entries.reduce((total, entry) => total + entry.size, 0)
    summary.topEntries = [...report.entries]
      .sort((a, b) => b.size - a.size)
      .slice(0, 5)
      .map(entry => ({ type: entry.type, size: entry.size, instances: entry.instances }))
  } else if (report.type === 'health') {
    summary.windowCount = report.timeWindowStatistics.length
  }
  // Drop undefined members so the value stays lossless JSON.
  return JSON.parse(JSON.stringify(summary))
}

function countNodes(thread, nodes) {
  const seen = new Set()
  const visit = (id) => {
    if (seen.has(id)) return
    seen.add(id)
    const node = nodes[id]
    if (node !== undefined) for (const child of node.children) visit(child)
  }
  for (const root of thread.children) visit(root)
  return seen.size
}

function topMethods(nodes, threads, limit) {
  const totals = []
  const threadTime = threads.reduce((total, thread) => total + thread.time, 0)
  if (threadTime <= 0) return totals
  const accumulators = new Map()
  for (const node of nodes) {
    const key = `${node.className}\u0000${node.methodName}\u0000${node.methodDesc}`
    let accumulator = accumulators.get(key)
    if (accumulator === undefined) {
      accumulator = {
        className: node.className,
        methodName: node.methodName,
        methodDesc: node.methodDesc,
        lineNumber: node.lineNumber,
        selfTimeMs: 0,
        totalTimeMs: 0,
      }
      accumulators.set(key, accumulator)
    }
    let childTime = 0
    for (const childId of node.children) childTime += nodes[childId]?.time ?? 0
    accumulator.selfTimeMs += Math.max(0, node.time - childTime)
    accumulator.totalTimeMs += node.time
  }
  for (const accumulator of accumulators.values()) {
    if (accumulator.selfTimeMs > 0) {
      totals.push({
        ...accumulator,
        selfPercent: accumulator.selfTimeMs / threadTime * 100,
        totalPercent: accumulator.totalTimeMs / threadTime * 100,
      })
    }
  }
  totals.sort((a, b) => b.selfTimeMs - a.selfTimeMs)
  return totals.slice(0, limit)
}
