"use client";

import * as React from "react";

interface WebGLBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface WebGLBoundaryState {
  hasError: boolean;
}

/**
 * Isolates WebGL / Three.js rendering errors so hero copy and navigation
 * remain fully functional with a polished static fallback.
 */
export class WebGLBoundary extends React.Component<
  WebGLBoundaryProps,
  WebGLBoundaryState
> {
  constructor(props: WebGLBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): WebGLBoundaryState {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
