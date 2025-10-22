const Box = props => {
  const {text, className} = props
  return (
    <div className={className}>
      <h1 className=''>{text}</h1>
    </div>
  )
}

const element = (
  <div className='bg-container'>
    <h1 className='heading'>Boxes</h1>
    <div className='boxes-container'>
      <Box text='Small' className='box small' />
      <Box text='Medium' className='box medium' />
      <Box text='Large' className='box large' />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
