import React from 'react'
import ReactDOM from 'react-dom/client'

const anotherElement = (
  <a href='https://google.com' target='_blank'>Visit Google</a>
)

const reactElement = React.createElement(
  'a',
  {href: 'https://google.com', target: '_blank'},
  'Click me to Visit Google'
)

ReactDOM.createRoot(document.getElementById('root')).render(
  reactElement,  
  anotherElement
)
