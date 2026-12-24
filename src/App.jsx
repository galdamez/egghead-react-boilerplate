import React from 'react'

const Warning  = React.lazy(() => import('./Warning.jsx'))

class App extends React.Component {
    state = {
        count: 0
    }

    render() {
        const { count } = this.state
        return (
            <div>
                <h1>Hello World.</h1>
                <h2 className={count > 10 ? 'warning' : null}>
                    Count: {this.state.count}
                </h2>
                <button onClick={() => this.setState(state => ({count: state.count + 1}))}>+</button>
                <button onClick={() => this.setState(state => ({count: state.count - 1}))}>-</button>
                {
                    count > 10 ? 
                        <React.Suspense fallback={null}>
                            <Warning />
                        </React.Suspense>
                        : null
                }
            </div>
        )
    }
}

export default App