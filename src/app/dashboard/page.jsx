 
import { auth } from "@/lib/auth";
 
import { headers } from "next/headers";
import { redirect } from "next/navigation";



const DashboardPage = async () => {
    const session = await auth.api.getSession({
    headers: await headers() // you need to pass the headers object.
})

console.log('session data in DashboardPage', session)
const user = session?.user;
if(!user) {
   redirect('/auth/signin');
    return <div>Please sign in to access the dashboard.</div>
}
    return (
        <div>
            <h1>Dashboard</h1>
        </div>
    );
};

export default DashboardPage;