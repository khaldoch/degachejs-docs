import { CodeBlock } from '@/components/code-block'
import { useState } from 'react'

export default function GettingStarted() {
  const [activeLanguage, setActiveLanguage] = useState('js')

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1>Getting Started with degache</h1>

      <p className="text-lg mb-8">
        degache is a utility library designed specifically for Tunisian developers, providing tools for working with CIN, phone numbers, addresses, and more.
        Available for both JavaScript/TypeScript and Go.
      </p>

      {/* Language Selector */}
      <div className="flex mb-8 border-b border-gray-200 dark:border-gray-700">
        <button
          className={`px-6 py-3 text-sm font-medium border-b-2 ${
            activeLanguage === 'js'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
          }`}
          onClick={() => setActiveLanguage('js')}
        >
          JavaScript/TypeScript
        </button>
        <button
          className={`px-6 py-3 text-sm font-medium border-b-2 ${
            activeLanguage === 'go'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
          }`}
          onClick={() => setActiveLanguage('go')}
        >
          Go
        </button>
      </div>

      <h2>Installation</h2>
      <p>Install degache using your preferred package manager:</p>

      {activeLanguage === 'js' ? (
        <CodeBlock
          language="bash"
          code={`npm install degachejs

# or

yarn add degachejs

# or

pnpm add degachejs`}
        />
      ) : (
        <CodeBlock
          language="bash"
          code={`go get github.com/degache-go/degache`}
        />
      )}

      <h2>Basic Usage</h2>
      <p>Import the functions you need from the library:</p>

      {activeLanguage === 'js' ? (
        <CodeBlock
          language="typescript"
          code={`import {
  validateCIN,
  formatPhoneNumber,
  validateTaxID,
  formatCurrency,
  validateRIB,
  getBankFromRIB,
  formatDate
} from 'degachejs';

// Validate CIN
const isCINValid = validateCIN('12345678');

// Format phone number
const phoneNumber = formatPhoneNumber('20123456');

// Validate Tax ID
const isTaxIDValid = validateTaxID('1234567A/P/M/000');

// Format currency
const price = formatCurrency(1234.56, { symbol: true });

// Validate RIB
const isRIBValid = validateRIB('12345678901234567890');

// Get bank information
const bankInfo = getBankFromRIB('12345678901234567890');

// Format date
const formattedDate = formatDate(new Date());`}
        />
      ) : (
        <CodeBlock
          language="go"
          code={`package main

import (
    "fmt"
    "time"
    "github.com/degache-go/degache"
    "github.com/degache-go/degache/formatters"
)

func main() {
    // Validate CIN
    isCINValid := degache.ValidateCIN("12345678")

    // Format phone number
    phoneNumber, _ := degache.FormatPhoneNumber("20123456")

    // Validate Tax ID
    isTaxIDValid := degache.ValidateTaxID("1234567A/P/M/000")

    // Format currency
    price := degache.FormatCurrency(1234.56)

    // Validate RIB
    isRIBValid := degache.ValidateRIB("01234567890123456789")

    // Get bank information
    bankInfo := degache.GetBankFromRIB("01234567890123456789")

    // Format date
    formattedDate := formatters.FormatDate(time.Now())

    fmt.Println("All validations completed!")
}`}
        />
      )}

      {activeLanguage === 'js' ? (
        <>
          <h2>TypeScript Support</h2>
          <p>
            degache.js is written in TypeScript and provides full type definitions for all its functions and data structures.
            This ensures you get proper autocompletion and type checking in your IDE.
          </p>

          <CodeBlock
            language="typescript"
            code={`import { validateCIN, type CIN } from 'degachejs';

// TypeScript will enforce the correct type
const cin: CIN = '12345678';
const isValid = validateCIN(cin);`}
          />
        </>
      ) : (
        <>
          <h2>Type Safety</h2>
          <p>
            degache-go provides strongly-typed APIs with custom types for Tunisian data formats.
            This ensures compile-time safety and better IDE support.
          </p>

          <CodeBlock
            language="go"
            code={`import (
    "github.com/degache-go/degache"
    "github.com/degache-go/degache/types"
)

// Use custom types for better type safety
var cin types.CIN = "12345678"
var phone types.PhoneNumber = "20123456"

// Validation with options
opts := types.PhoneNumberValidationOptions{Strict: true}
isValid := degache.ValidatePhoneNumber(string(phone), opts)`}
          />
        </>
      )}

      <h2>Next Steps</h2>
      <p>
        Now that you have degache installed, you can explore the different modules:
      </p>

      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Validators</strong> - Functions for validating Tunisian-specific data formats
        </li>
        <li>
          <strong>Formatters</strong> - Functions for formatting data in Tunisian conventions
        </li>
        <li>
          <strong>Constants</strong> - Useful predefined data like banks, carriers, and governorates
        </li>
      </ul>

      <p className="mt-8">
        Check out the <a href="/docs/api-reference" className="text-primary hover:underline">API Reference</a> for detailed documentation on each function.
      </p>

      {activeLanguage === 'go' && (
        <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h3 className="text-lg font-bold mb-2">🚀 Go-Specific Features</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Zero external dependencies</li>
            <li>High performance (sub-microsecond validations)</li>
            <li>Thread-safe operations</li>
            <li>Comprehensive error handling</li>
            <li>Extensive benchmarks and tests</li>
          </ul>
        </div>
      )}
    </div>
  )
}
