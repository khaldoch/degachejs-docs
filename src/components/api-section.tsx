'use client'

import { CodeBlock } from '@/components/code-block'

interface ApiSectionProps {
  language: 'js' | 'go'
}

export function ApiSection({ language }: ApiSectionProps) {
  if (language === 'js') {
    return <JavaScriptApiSection />
  }
  return <GoApiSection />
}

function JavaScriptApiSection() {
  return (
    <>
      <section id="validators" className="mb-12">
        <h2>Validators</h2>
        
        <div className="space-y-8">
          <div>
            <h3 id="validate-cin">validateCIN</h3>
            <p>Validates a Tunisian CIN (Carte d'Identité Nationale).</p>
            
            <CodeBlock 
              language="typescript"
              code={`/**
 * Validates a Tunisian CIN (Carte d'Identité Nationale)
 * @param cin - The CIN number to validate
 * @returns boolean indicating if the CIN is valid
 */
function validateCIN(cin: string): boolean`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="typescript"
              code={`import { validateCIN } from 'degachejs';

// Simple validation
const isValid = validateCIN('12345678'); // true`}
            />
          </div>

          <div>
            <h3 id="validate-phone-number">validatePhoneNumber</h3>
            <p>Validates a Tunisian phone number.</p>
            
            <CodeBlock 
              language="typescript"
              code={`/**
 * Validates a Tunisian phone number
 * @param phoneNumber - The phone number to validate
 * @returns boolean indicating if the phone number is valid
 */
function validatePhoneNumber(phoneNumber: string): boolean`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="typescript"
              code={`import { validatePhoneNumber } from 'degachejs';

// Validate phone number
const isValid = validatePhoneNumber('20123456'); // true`}
            />
          </div>

          <div>
            <h3 id="validate-tax-id">validateTaxID</h3>
            <p>Validates a Tunisian Tax ID (Matricule Fiscal).</p>
            
            <CodeBlock 
              language="typescript"
              code={`/**
 * Validates a Tunisian Tax ID (Matricule Fiscal)
 * @param taxID - The Tax ID to validate
 * @returns boolean indicating if the Tax ID is valid
 */
function validateTaxID(taxID: string): boolean`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="typescript"
              code={`import { validateTaxID } from 'degachejs';

const isValid = validateTaxID('1234567A/P/M/000');`}
            />
          </div>
        </div>
      </section>

      <section id="formatters" className="mb-12">
        <h2>Formatters</h2>
        
        <div className="space-y-8">
          <div>
            <h3 id="format-phone-number">formatPhoneNumber</h3>
            <p>Formats a Tunisian phone number with proper spacing and country code.</p>
            
            <CodeBlock 
              language="typescript"
              code={`/**
 * Formats a Tunisian phone number
 * @param phoneNumber - The phone number to format
 * @returns formatted phone number with country code and proper spacing
 */
function formatPhoneNumber(phoneNumber: string): string`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="typescript"
              code={`import { formatPhoneNumber } from 'degachejs';

// Format phone number
const formatted = formatPhoneNumber('20123456');
console.log(formatted); // +216 20 123 456`}
            />
          </div>

          <div>
            <h3 id="format-currency">formatCurrency</h3>
            <p>Formats a number as Tunisian currency.</p>
            
            <CodeBlock 
              language="typescript"
              code={`/**
 * Formats a number as Tunisian currency
 * @param amount - The amount to format
 * @param options - Formatting options
 * @returns formatted currency string
 */
function formatCurrency(amount: number, options?: CurrencyFormatOptions): string`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="typescript"
              code={`import { formatCurrency } from 'degachejs';

const amount = formatCurrency(1234.56);
console.log(amount); // 1.234,560 دينار تونسي`}
            />
          </div>
        </div>
      </section>

      <section id="constants" className="mb-12">
        <h2>Constants</h2>
        
        <div className="space-y-8">
          <div>
            <h3 id="banks">BANKS</h3>
            <p>List of Tunisian banks with their codes and names.</p>
            
            <CodeBlock 
              language="typescript"
              code={`/**
 * List of Tunisian banks
 */
const BANKS: Record<string, Bank>`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="typescript"
              code={`import { BANKS } from 'degachejs';

// Access list of Tunisian banks
console.log(BANKS);`}
            />
          </div>

          <div>
            <h3 id="carriers">CARRIERS</h3>
            <p>List of Tunisian mobile carriers with their prefixes.</p>
            
            <CodeBlock 
              language="typescript"
              code={`/**
 * List of Tunisian mobile carriers
 */
const CARRIERS: Record<string, Carrier>`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="typescript"
              code={`import { CARRIERS } from 'degachejs';

// Access list of mobile carriers
console.log(CARRIERS);`}
            />
          </div>
        </div>
      </section>
    </>
  )
}

function GoApiSection() {
  return (
    <>
      <section id="validators" className="mb-12">
        <h2>Validators</h2>
        
        <div className="space-y-8">
          <div>
            <h3 id="validate-cin">ValidateCIN</h3>
            <p>Validates a Tunisian CIN (Carte d'Identité Nationale).</p>
            
            <CodeBlock 
              language="go"
              code={`// ValidateCIN validates a Tunisian CIN (Carte d'Identité Nationale)
// A valid CIN is an 8-digit number starting with 0 or 1
//
// Parameters:
//   - cin: The CIN number to validate
//
// Returns:
//   - bool: true if the CIN is valid, false otherwise
func ValidateCIN(cin string) bool`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="go"
              code={`import "github.com/degache-go/degache"

// Simple validation
isValid := degache.ValidateCIN("12345678") // true`}
            />
          </div>

          <div>
            <h3 id="validate-phone-number">ValidatePhoneNumber</h3>
            <p>Validates a Tunisian phone number with optional strict mode.</p>
            
            <CodeBlock 
              language="go"
              code={`// ValidatePhoneNumber validates a Tunisian phone number
//
// Parameters:
//   - phoneNumber: The phone number to validate
//   - options: Validation options (optional)
//
// Returns:
//   - bool: true if the phone number is valid, false otherwise
func ValidatePhoneNumber(phoneNumber string, options ...PhoneNumberValidationOptions) bool`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="go"
              code={`import "github.com/degache-go/degache"

// Basic validation
isValid := degache.ValidatePhoneNumber("20123456") // true

// Strict validation
opts := degache.PhoneNumberValidationOptions{Strict: true}
isValid = degache.ValidatePhoneNumber("20123456", opts)`}
            />
          </div>

          <div>
            <h3 id="get-carrier-info">GetCarrierInfo</h3>
            <p>Gets carrier information from a phone number.</p>
            
            <CodeBlock 
              language="go"
              code={`// GetCarrierInfo gets carrier information from a phone number
//
// Parameters:
//   - phoneNumber: The phone number to check
//   - options: Validation options (optional)
//
// Returns:
//   - *CarrierInfo: carrier information or nil if invalid
func GetCarrierInfo(phoneNumber string, options ...PhoneNumberValidationOptions) *CarrierInfo`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="go"
              code={`import "github.com/degache-go/degache"

// Get carrier information
carrier := degache.GetCarrierInfo("20123456")
if carrier != nil {
    fmt.Printf("Carrier: %s\\n", carrier.Carrier.Name)
}`}
            />
          </div>
        </div>
      </section>

      <section id="formatters" className="mb-12">
        <h2>Formatters</h2>
        
        <div className="space-y-8">
          <div>
            <h3 id="format-phone-number">FormatPhoneNumber</h3>
            <p>Formats a Tunisian phone number with country code and proper spacing.</p>
            
            <CodeBlock 
              language="go"
              code={`// FormatPhoneNumber formats a Tunisian phone number with country code and proper spacing
//
// Parameters:
//   - phoneNumber: The phone number to format
//
// Returns:
//   - string: formatted phone number with country code and proper spacing
//   - error: error if phone number is invalid
func FormatPhoneNumber(phoneNumber string) (string, error)`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="go"
              code={`import "github.com/degache-go/degache"

// Format phone number
formatted, err := degache.FormatPhoneNumber("20123456")
if err == nil {
    fmt.Println(formatted) // +216 20 123 456
}`}
            />
          </div>

          <div>
            <h3 id="format-currency">FormatCurrency</h3>
            <p>Formats an amount in Tunisian Dinar with proper formatting.</p>
            
            <CodeBlock 
              language="go"
              code={`// FormatCurrency formats an amount in Tunisian Dinar with proper formatting
//
// Parameters:
//   - amount: The amount to format
//   - options: Formatting options (optional)
//
// Returns:
//   - string: formatted currency string
func FormatCurrency(amount float64, options ...CurrencyFormatOptions) string`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="go"
              code={`import "github.com/degache-go/degache"

amount := degache.FormatCurrency(1234.56)
fmt.Println(amount) // 1.234,560 دينار تونسي`}
            />
          </div>
        </div>
      </section>

      <section id="constants" className="mb-12">
        <h2>Constants</h2>
        
        <div className="space-y-8">
          <div>
            <h3 id="banks">Banks</h3>
            <p>Map of Tunisian banks with their codes and names.</p>
            
            <CodeBlock 
              language="go"
              code={`// Banks contains major Tunisian banks
var Banks = map[string]Bank{
    "01": {Name: "Banque Centrale de Tunisie", Code: "01"},
    "02": {Name: "Banque de Tunisie", Code: "02"},
    // ... more banks
}`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="go"
              code={`import "github.com/degache-go/degache"

// Access list of Tunisian banks
for code, bank := range degache.Banks {
    fmt.Printf("%s: %s\\n", code, bank.Name)
}`}
            />
          </div>

          <div>
            <h3 id="carriers">Carriers</h3>
            <p>Map of Tunisian mobile carriers with their prefixes.</p>
            
            <CodeBlock 
              language="go"
              code={`// Carriers contains all Tunisian mobile carriers and their prefixes
var Carriers = map[string]Carrier{
    "OOREDOO": {Name: "Ooredoo Tunisia", Prefixes: []string{"2", "5"}},
    "ORANGE":  {Name: "Orange Tunisia", Prefixes: []string{"4"}},
    "TELECOM": {Name: "Tunisie Telecom", Prefixes: []string{"9"}},
}`}
            />
            
            <h4>Example</h4>
            <CodeBlock 
              language="go"
              code={`import "github.com/degache-go/degache"

// Access list of mobile carriers
for name, carrier := range degache.Carriers {
    fmt.Printf("%s: %s\\n", name, carrier.Name)
}`}
            />
          </div>
        </div>
      </section>
    </>
  )
}
