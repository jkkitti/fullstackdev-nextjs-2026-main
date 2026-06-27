"use client"
import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import supabase from '@/libs/supabase'
import { signInWithGithub, signOut } from '@/libs/authentication'

export default function GithubSignInButton() {
	const className = {
		button: 'bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-lg shadow'
	}
	const [user, setUser] = useState(null)
	const pathname = usePathname()
	const router = useRouter()

	useEffect(() => {
		supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null))

		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((_event, session) => {
			setUser(session?.user ?? null)
		})

		return () => subscription.unsubscribe()
	}, [])

	async function handleSignOut() {
		await signOut()
		router.refresh()
	}

	return (
		<div>
			{
				user ?
					(<button
						type="button"
						className={className.button}
						onClick={handleSignOut}>
						Logout
					</button >
					) : (
						<button
							type="button"
							className={className.button}
							onClick={() => signInWithGithub(pathname)}>
							Login with Github
						</button>
					)
			}
		</div>

	)
}
