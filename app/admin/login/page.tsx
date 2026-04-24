import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-gray-50 items-center">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <div className="flex justify-center">
          <div className="bg-indigo-600 p-2 rounded-xl text-white">
            <ShieldCheck className="w-8 h-8" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-gray-900">
          Admin Console
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Secure access for authorized administrators only
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-sm">
        <div className="bg-white px-6 py-10 shadow sm:rounded-2xl sm:px-12 border border-indigo-100">
          <form className="space-y-6" action="/admin">
            <div>
              <label
                htmlFor="admin-id"
                className="block text-sm font-medium text-gray-900"
              >
                Admin ID / Email
              </label>
              <div className="mt-2">
                <input
                  id="admin-id"
                  name="admin-id"
                  type="text"
                  required
                  className="block w-full rounded-lg border-0 py-2.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  placeholder="admin@doit.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-900"
              >
                Secret Password
              </label>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="block w-full rounded-lg border-0 py-2.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-lg bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors"
              >
                Authorize Access
              </button>
            </div>
          </form>

          <p className="mt-8 text-center text-xs text-gray-400 uppercase tracking-widest font-bold">
            Restricted Area
          </p>
        </div>
        
        <div className="mt-6 text-center">
          <Link href="/login" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
            &larr; Back to User Login
          </Link>
        </div>
      </div>
    </div>
  );
}
