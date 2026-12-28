export default function Button({onClick,style,type,text}) {
  return (
    <button onClick={onClick} className={`${style} cursor-pointer`} type={type}>
        {text}
    </button>
  )
}
