import ResponseDetail from '@/components/ResponseDetail';
export default async function ResponsePage({params}){const {id}=await params;return <ResponseDetail id={id}/>}
