<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import Button from '$lib/components/Button.svelte';

	interface Props {
		data: {
			session: {
				user?: {
					name?: string | null;
					email?: string | null;
				};
			} | null;
		};
	}

	let { data }: Props = $props();

	async function handleSignOut() {
		await fetch('/api/auth/logout', { method: 'POST' });
		await invalidateAll();
		goto('/');
	}
</script>

<svelte:head>
	<title>Auth App - Home</title>
</svelte:head>

<div class="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
	<nav class="bg-white/80 backdrop-blur-sm shadow-lg border-b border-white/20">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between h-16 items-center">
				<div class="flex-shrink-0">
					<a href="/" class="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200">AuthApp</a>
				</div>
				<div class="flex items-center gap-4">
					{#if data.session}
						<a href="/dashboard" class="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md hover:bg-indigo-50 transition-all duration-200">Dashboard</a>
						<a href="/profile" class="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md hover:bg-indigo-50 transition-all duration-200">Profile</a>
						<Button onclick={handleSignOut} variant="secondary" class="hover:scale-105 transition-transform duration-200">Sign Out</Button>
					{:else}
						<a href="/auth/signin">
							<Button variant="secondary" class="hover:scale-105 transition-transform duration-200">Sign In</Button>
						</a>
						<a href="/auth/signup">
							<Button variant="primary" class="hover:scale-105 transition-transform duration-200">Sign Up</Button>
						</a>
					{/if}
				</div>
			</div>
		</div>
	</nav>

	<main class="flex-1 flex items-center justify-center px-4">
		<div class="text-center max-w-2xl">
			<h1 class="text-4xl font-extrabold bg-gradient-to-r from-gray-900 via-indigo-800 to-purple-800 bg-clip-text text-transparent sm:text-5xl md:text-6xl">
				Secure Authentication
				<span class="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Made Simple</span>
			</h1>
			<p class="mt-6 text-lg text-gray-700">
				A full-stack authentication system built with SvelteKit, Auth.js, PostgreSQL, and Drizzle
				ORM. Featuring secure database sessions and beautiful UI.
			</p>
			<div class="mt-10 flex justify-center gap-4">
				{#if data.session}
					<a href="/dashboard">
						<Button variant="primary" class="hover:scale-105 transition-transform duration-200">Go to Dashboard</Button>
					</a>
				{:else}
					<a href="/auth/signup">
						<Button variant="primary" class="hover:scale-105 transition-transform duration-200">Get Started</Button>
					</a>
					<a href="/auth/signin">
						<Button variant="secondary" class="hover:scale-105 transition-transform duration-200">Sign In</Button>
					</a>
				{/if}
			</div>
		</div>
	</main>

	<footer class="bg-white/80 backdrop-blur-sm border-t border-white/20">
		<div class="max-w-7xl mx-auto py-6 px-4 text-center text-gray-600 text-sm">
			Built using SvelteKit, Auth.js, PostgreSQL & Drizzle ORM
		</div>
	</footer>
</div>