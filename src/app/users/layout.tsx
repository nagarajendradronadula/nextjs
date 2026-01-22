export default function UserLayout({children}: {children: React.ReactNode}){
     return (
        <div className="container flex flex-col justify-center items-center m-auto p-4 w-full">
            {children}
        </div>
     )
}