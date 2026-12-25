"use client"

import { Component, type ReactNode } from "react"

interface Props { children: ReactNode; fallback?: ReactNode; resetKey?: string }
interface State { errored: boolean; key?: string }

export default class SectionErrorBoundary extends Component<Props, State> {
  state: State = { errored: false, key: this.props.resetKey }

  static getDerivedStateFromError() {
    return { errored: true }
  }

  static getDerivedStateFromProps(props: Props, state: State): Partial<State> | null {
    return props.resetKey === state.key ? null : { errored: false, key: props.resetKey }
  }

  render() {
    if (this.state.errored) return this.props.fallback ?? null
    return this.props.children
  }
}
