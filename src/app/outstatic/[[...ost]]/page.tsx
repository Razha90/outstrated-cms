import { Outstatic } from 'outstatic'
import 'outstatic/outstatic.css'

export default async function Page({ params }: { params: { ost: string[] } }) {
    const { ost } = await params
    return <Outstatic ost={ost} />
}
