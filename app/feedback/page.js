import Navbar from '@/components/Navbar';
import MultiStepForm from '@/components/MultiStepForm';
export const metadata={title:'Share your perspective'};
export default function FeedbackPage(){return <><Navbar action={false}/><main className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-18"><div className="mb-9 text-center"><p className="eyebrow">An invitation to reflect</p><h1 className="serif mt-4 text-4xl md:text-5xl">Share your perspective</h1><p className="mx-auto mt-4 max-w-xl leading-7 text-muted">Take your time. Specific memories and thoughtful observations make your words more meaningful.</p></div><MultiStepForm/></main></>}
