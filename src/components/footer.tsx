import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">degache.js</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              A Tunisian utility library for working with CIN, phone numbers, addresses, and more.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              Built with ❤️ for the Tunisian developer community 🇹🇳
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Documentation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/docs/getting-started" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-400">
                  Getting Started
                </Link>
              </li>
              <li>
                <Link href="/docs/api-reference" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-400">
                  API Reference
                </Link>
              </li>
              <li>
                <Link href="/examples" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-400">
                  Examples
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="https://github.com/KhalidRouissi1/degachejs" 
                  className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-400"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </Link>
              </li>
              <li>
                <Link 
                  href="https://github.com/KhalidRouissi1/degachejs/issues" 
                  className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-400"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Issues
                </Link>
              </li>
              <li>
                <Link 
                  href="https://github.com/KhalidRouissi1/degachejs/blob/main/CONTRIBUTING.md" 
                  className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-400"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contributing
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8 text-center text-gray-600 dark:text-gray-300">
          <p>
            &copy; {new Date().getFullYear()} degache.js. Released under the MIT License.
          </p>
        </div>
      </div>
    </footer>
  )
}
