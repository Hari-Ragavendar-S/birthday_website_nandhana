import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Globe Error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '2rem',
          textAlign: 'center',
          color: '#7A3025',
          fontFamily: 'Playfair Display, serif'
        }}>
          <h3>🌍 Globe is loading...</h3>
          <p>Please refresh the page</p>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
