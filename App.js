const heading = React.createElement('div',{id:"parent"},
                  [
                    React.createElement('div',{id:"child 1"},
                      [
                        React.createElement('h1',{},"i am child 1 h1"),
                        React.createElement('h2',{},'i am child 1 h2')
                      ]
                    ),
                    React.createElement('div',{id:"child 2"},
                      [
                        React.createElement('h1',{},"i am child 2 h2"),
                        React.createElement('h2',{},"i am child 2 h2")
                      ]
                    )
                  ]
                );
    const root    = ReactDOM.createRoot(document.getElementById('root'));
    root.render(heading);