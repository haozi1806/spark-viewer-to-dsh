/** Browser half of spark-viewer-to-dsh. */
import * as React from 'react'
import { en, zh } from './copy'
import { SPARK_TAB_ID, SPARK_TAB_KIND } from './constants'
import { SparkGuideIcon, SparkOpenWatcher, SparkPane, SparkTitle } from './ReportBody'
import styles from './styles.css'

const NS = 'sparkViewer'

export const inject = ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs']

export function apply(ctx: any): void {
  const t = ctx.locale.bind(NS)

  ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'spark-viewer-to-dsh: dictionaries')

  ctx.effect(() => {
    if (typeof document === 'undefined') return () => {}
    const element = document.createElement('style')
    element.dataset.plugin = SPARK_TAB_ID
    element.textContent = styles
    document.head.append(element)
    return () => element.remove()
  }, 'spark-viewer-to-dsh: styles')

  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: SPARK_TAB_ID,
    kind: SPARK_TAB_KIND,
    priority: 'extension',
    title: () => t('tab.title'),
    guide: [{
      id: 'open',
      order: 45,
      title: () => t('guide.title'),
      description: () => t('guide.description'),
      icon: SparkGuideIcon,
    }],
  }), 'spark-viewer-to-dsh: sidebar tab type')

  ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
    name: 'sidebar.right.pane.tab',
    key: SPARK_TAB_ID,
    locale: NS,
    inject: (sessionId: string) => ({ sessionId }),
  }, SparkPane)), 'spark-viewer-to-dsh: sidebar tab body')

  ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
    name: 'sidebar.right.pane.tab.title',
    key: SPARK_TAB_ID,
    locale: NS,
  }, SparkTitle)), 'spark-viewer-to-dsh: sidebar tab title')

  ctx.effect(() => ctx.slots.inject('conversation.input.overlay', () => ctx.slots.register({
    name: 'conversation.input.overlay',
    id: 'spark-viewer-open-watcher',
    order: 70,
    locale: NS,
    inject: (sessionId: string) => ({
      sessionId,
      openReport: (reportId: string) => {
        try {
          ctx.sidebarRight.openTab(SPARK_TAB_KIND, { params: { reportId } })
        } catch (error) {
          // The watched Session may no longer be the on-screen Session.
          console.warn('[spark-viewer-to-dsh] could not open the report tab', error)
        }
      },
    }),
  }, SparkOpenWatcher)), 'spark-viewer-to-dsh: agent open watcher')
}
