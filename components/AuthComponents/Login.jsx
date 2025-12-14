import Image from "next/image";
import { login } from "./action";
export default function Login() {
  return (
    <>
      <div className="min-h-screen flex flex-col relative justify-center items-center">
        <Image src="/GKTLogo.png" alt="GKT Meditech Loogo" width={100} height={100} className="bg-white rounded-2xl absolute top-5 left-5"/>
        <div className="flex flex-col xl:w-4/12 lg:w-6/12 md:w-8/12 w-full justify-center px-6 py-12 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm ">
          <Image src="/SemenAnalytica.png" alt="Semenanalytica Logo" className="mx-auto" height={150} width={150}/>
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-zinc-900">Sign in to your account</h2>
        </div>
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-zinc-900">
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@example.com"
                  className="block w-full border-b-2 focus:border-b-6 text-zinc-900 placeholder:text-zinc-900 border-zinc-900 px-3 py-1.5 text-base  sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm/6 font-medium text-gray-100">
                  Password
                </label>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="email"
                  placeholder="********"
                  className="block w-full border-b-2 text-zinc-900 focus:border-b-6 placeholder:text-zinc-900 border-zinc-900 px-3 py-1.5 text-base  sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <button
              formAction={login}
                className="flex w-full justify-center rounded-md bg-green-700 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-green-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
              >
                Sign in
              </button>
            </div>
          </form>
        </div>
        </div>
      </div>
    </>
  )
}
