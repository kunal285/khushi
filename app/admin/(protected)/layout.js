import { redirect } from 'next/navigation';
import { getAdmin } from '@/lib/auth';
import AdminSidebar from '@/components/AdminSidebar';
export const metadata={title:'Admin',robots:{index:false,follow:false}};
export default async function ProtectedLayout({children}){const admin=await getAdmin().catch(()=>null);if(!admin)redirect('/admin/login');return <div className="min-h-screen md:flex"><AdminSidebar/><main className="min-w-0 flex-1 px-5 py-8 md:px-10 md:py-10">{children}</main></div>}
