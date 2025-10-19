import Link from 'next/link'
import { useState } from 'react'
import { CodeBlock } from '@/components/code-block'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center py-16">
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">🌴 degache</h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300">
            Tunisian Developer&apos;s Essential Utility Library
          </p>
          <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">
            Available for JavaScript/TypeScript and Go
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/docs/getting-started">Get Started</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="https://github.com/KhalidRouissi1/degachejs" target="_blank" rel="noopener noreferrer">
              GitHub
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            title="CIN Validation"
            description="Validate Tunisian National ID cards with ease"
            icon="🆔"
            jsCode={`import { validateCIN } from 'degachejs';

// Simple validation
const isValid = validateCIN('12345678');`}
            goCode={`import "github.com/degache-go/degache"

// Simple validation
isValid := degache.ValidateCIN("12345678")`}
          />
          <FeatureCard
            title="Phone Numbers"
            description="Validate, format and get carrier info for Tunisian phone numbers"
            icon="📱"
            jsCode={`import { validatePhoneNumber, formatPhoneNumber } from 'degachejs';

// Validate phone number
const isValid = validatePhoneNumber('20123456');

// Format phone number
const formatted = formatPhoneNumber('20123456');
// +216 20 123 456`}
            goCode={`import "github.com/degache-go/degache"

// Validate phone number
isValid := degache.ValidatePhoneNumber("20123456")

// Format phone number
formatted, _ := degache.FormatPhoneNumber("20123456")
// +216 20 123 456`}
          />
          <FeatureCard
            title="Tax ID"
            description="Validate Tunisian Tax ID (Matricule Fiscal)"
            icon="💼"
            jsCode={`import { validateTaxID } from 'degachejs';

const isValid = validateTaxID('1234567A/P/M/000');`}
            goCode={`import "github.com/degache-go/degache"

isValid := degache.ValidateTaxID("1234567A/P/M/000")`}
          />
          <FeatureCard
            title="Currency Formatting"
            description="Format currency in Tunisian style"
            icon="💰"
            jsCode={`import { formatCurrency } from 'degachejs';

const amount = formatCurrency(1234.56);
// 1.234,560 دينار تونسي`}
            goCode={`import "github.com/degache-go/degache"

amount := degache.FormatCurrency(1234.56)
// 1.234,560 دينار تونسي`}
          />
          <FeatureCard
            title="Bank Account (RIB)"
            description="Validate RIB and get bank information"
            icon="🏦"
            jsCode={`import { validateRIB, getBankFromRIB } from 'degachejs';

// Validate RIB
const isValid = validateRIB('12345678901234567890');

// Get bank information
const bank = getBankFromRIB('12345678901234567890');`}
            goCode={`import "github.com/degache-go/degache"

// Validate RIB
isValid := degache.ValidateRIB("01234567890123456789")

// Get bank information
bank := degache.GetBankFromRIB("01234567890123456789")`}
          />
          <FeatureCard
            title="Useful Constants"
            description="Access lists of Tunisian banks, carriers, and governorates"
            icon="📋"
            jsCode={`import { BANKS, CARRIERS, GOVERNORATES } from 'degachejs';

// Access list of Tunisian banks
console.log(BANKS);

// Access list of mobile carriers
console.log(CARRIERS);`}
            goCode={`import "github.com/degache-go/degache"

// Access list of Tunisian banks
fmt.Println(degache.Banks)

// Access list of mobile carriers
fmt.Println(degache.Carriers)`}
          />
        </div>
      </section>

      {/* Installation Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Installation</h2>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-center">JavaScript/TypeScript</h3>
              <CodeBlock
                language="bash"
                code={`npm install degachejs

# or

yarn add degachejs

# or

pnpm add degachejs`}
              />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-center">Go</h3>
              <CodeBlock
                language="bash"
                code={`go get github.com/degache-go/degache`}
              />
            </div>
          </div>
          <p className="text-center mt-8">
            <Button asChild>
              <Link href="/docs/getting-started">Read the Documentation</Link>
            </Button>
          </p>
        </div>
      </section>

      {/* Why degachejs Section */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900 rounded-xl p-8 my-12">
        <h2 className="text-3xl font-bold text-center mb-8">Why degache? 🤔</h2>
        <div className="max-w-3xl mx-auto text-lg">
          <p>
            Tired of rewriting validation code for Tunisian CIN, phone numbers, and tax IDs?
            <strong className="text-primary"> degache</strong> is your go-to utility library for all things Tunisian!
          </p>
          <p>
            Named after the beautiful oasis city of Degache, this library brings the same refreshing relief to your development workflow.
            Available for both <strong>JavaScript/TypeScript</strong> and <strong>Go</strong> developers.
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-2">✅ Production Ready</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Comprehensive input validation</li>
                <li>Optimized performance</li>
                <li>High test coverage</li>
                <li>Type-safe APIs</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-2">🛠️ Developer Friendly</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Detailed documentation</li>
                <li>TypeScript support</li>
                <li>Intuitive API design</li>
                <li>Minimal dependencies</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ title, description, icon, jsCode, goCode }: {
  title: string;
  description: string;
  icon: string;
  jsCode: string;
  goCode: string;
}) {
  const [activeTab, setActiveTab] = useState('js');

  return (
    <Card className="overflow-hidden">
      <div className="p-6">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>
        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            <button
              className={`px-4 py-2 text-sm font-medium ${
                activeTab === 'js'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white'
                  : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
              onClick={() => setActiveTab('js')}
            >
              JavaScript
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium ${
                activeTab === 'go'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white'
                  : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
              onClick={() => setActiveTab('go')}
            >
              Go
            </button>
          </div>
          <CodeBlock
            language={activeTab === 'js' ? 'typescript' : 'go'}
            code={activeTab === 'js' ? jsCode : goCode}
          />
        </div>
      </div>
    </Card>
  )
}
