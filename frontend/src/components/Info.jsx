export function Info({ title, children }) {
	return (
		<div className="rounded-md border border-blue-200 bg-blue-50 p-4">
			<div className="font-medium text-blue-900">{title}</div>
			<div className="mt-1 text-sm text-blue-800">{children}</div>
		</div>
	);
}

export function EmptyState({ title, description, action }) {
	return (
		<div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
			<div className="text-lg font-semibold">{title}</div>
			<p className="mt-1 text-gray-600">{description}</p>
			{action && <div className="mt-4">{action}</div>}
		</div>
	);
}
