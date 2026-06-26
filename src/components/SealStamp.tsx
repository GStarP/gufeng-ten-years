interface Props {
  text?: string
}
export default function SealStamp({ text = '准' }: Props) {
  return <span className="seal" aria-label="已选">{text}</span>
}
