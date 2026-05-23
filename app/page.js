"use client";
/*
	Next.js components run on the server by default. 
	This line tells Next.js "this component runs in the browser." 
	You need this whenever you use useState, useEffect, 
	or any browser interaction like button clicks. 
	Without this line, your page would crash because the server doesn't know what useState is.
*/

import { useState } from "react";

const EXAMPLE_DIFF = `diff --git a/src/utils/cart.js b/src/utils/cart.js
index 4b3f2a1..9c8d4e2 100644
--- a/src/utils/cart.js
+++ b/src/utils/cart.js
@@ -1,5 +1,12 @@
-export function getTotal(items) {
-  return items.reduce((sum, i) => sum + i.price, 0);
+export function calculateCartTotal(items) {
+  if (!items || items.length === 0) return 0;
+  return items.reduce((sum, item) => {
+    const price = item.discountedPrice || item.price;
+    return sum + price * item.quantity;
+  }, 0);
 }`;

export default function Home() {
	const [diff, setDiff] = useState("");
	const [commitMessage, setCommitMessage] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [copied, setCopied] = useState(false);

	const generateCommit = async () => {
		if (!diff.trim()) {
			setError("Please paste a git diff first");
			return;
		}

		setLoading(true);
		setError("");
		setCommitMessage("");

		try {
			const response = await fetch("/api/generate-commit", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ diff })
			});

			const data = await response.json();

			if (!response.ok) {
				throw new Error(data.error || "Something went wrong");
			}

			setCommitMessage(data.commitMessage);
		} catch (err) {
			setError(err.message || "Something went wrong. Try again.");
		} finally {
			setLoading(false);
		}
	};

	const copyToClipboard = () => {
		navigator.clipboard.writeText(commitMessage);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	return (
		<main className="min-h-screen bg-gray-950 text-gray-100 py-12 px-4">
			<div className="max-w-3xl mx-auto">

				{/* Header */}
				<div className="mb-10">
					<h1 className="text-3xl font-bold text-white mb-2">
						Commit Message Generator
					</h1>
					<p className="text-gray-400">
						Paste your git diff and get a clean conventional commit message
					</p>
				</div>

				{/* Input */}
				<div className="mb-4">
					<div className="flex justify-between items-center mb-2">
						<label className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
							Git Diff
						</label>
						<button
							onClick={() => {
								setDiff(EXAMPLE_DIFF);
								setCommitMessage("");
								setError("");
							}}
							className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-400 
                         hover:text-gray-200 px-3 py-1 rounded transition-colors"
						>
							Load Example
						</button>
					</div>
					<textarea
						value={diff}
						onChange={(e) => setDiff(e.target.value)}
						placeholder={"Paste your git diff here...\n\nRun 'git diff' or 'git diff --staged' in your terminal"}
						rows={12}
						className="w-full bg-gray-900 border border-gray-700 rounded-lg
                       text-gray-100 font-mono text-sm p-4 resize-y
                       focus:outline-none focus:border-blue-500
                       placeholder-gray-600 transition-colors"
						data-gramm="false"
						data-gramm_editor="false"
						spellCheck="false"
					/>
				</div>

				{/* Button */}
				<button
					onClick={generateCommit}
					disabled={loading}
					className="w-full bg-green-700 hover:bg-green-600 disabled:bg-gray-800 
                     disabled:text-gray-600 text-white font-semibold py-3 px-6 
                     rounded-lg transition-colors mb-4 cursor-pointer
                     disabled:cursor-not-allowed"
				>
					{loading ? "Generating..." : "Generate Commit Message"}
				</button>

				{/* Error */}
				{error && (
					<div className="bg-red-950 border border-red-800 text-red-400 
                          rounded-lg px-4 py-3 mb-4 text-sm">
						{error}
					</div>
				)}

				{/* Output */}
				{commitMessage && (
					<div>
						<div className="flex justify-between items-center mb-2">
							<label className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
								Generated Commit Message
							</label>
							<button
								onClick={copyToClipboard}
								className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-400 
                           hover:text-gray-200 px-3 py-1 rounded transition-colors"
							>
								{copied ? "Copied!" : "Copy"}
							</button>
						</div>
						<pre className="bg-gray-900 border border-gray-700 rounded-lg 
                            text-green-400 font-mono text-sm p-5 
                            whitespace-pre-wrap break-words leading-relaxed">
							{commitMessage}
						</pre>
					</div>
				)}

			</div>
		</main>
	);
}