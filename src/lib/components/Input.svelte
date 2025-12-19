<script lang="ts">
	interface Props {
		type?: string;
		name: string;
		label: string;
		value?: string;
		placeholder?: string;
		required?: boolean;
		disabled?: boolean;
		error?: string;
		autocomplete?: string;
	}

	let {
		type = 'text',
		name,
		label,
		value = $bindable(''),
		placeholder = '',
		required = false,
		disabled = false,
		error = '',
		autocomplete
	}: Props = $props();
</script>

<div class="space-y-1">
	<label for={name} class="block text-sm font-medium text-gray-700">
		{label}
		{#if required}<span class="text-red-500">*</span>{/if}
	</label>
	<input
		{type}
		{name}
		id={name}
		bind:value
		{placeholder}
		{required}
		{disabled}
		autocomplete={autocomplete as any}
		class="appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors
		{error ? 'border-red-300 text-red-900' : 'border-gray-300 text-gray-900'}
		{disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}"
	/>
	{#if error}
		<p class="text-sm text-red-600">{error}</p>
	{/if}
</div>