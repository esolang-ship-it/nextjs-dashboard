import SideNav from '@/app/ui/dashboard/sidenav';

export default function Layout({ children } : {children: React.ReactNode}) {
    console.log('It looks like a user requested a page at /dashboard');
    //other code that the server will run when a user makes a request at this URL



    //the server should return an html document
    return (
        <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
            <div className="w-full flex-none md:w-64">
                <SideNav />
            </div>
            <div className="grow md:overflow-y-auto">
                {children}
            </div>
        </div>
    );
}