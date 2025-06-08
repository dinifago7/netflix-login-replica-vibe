
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CreditCard, Lock, ChevronLeft, AlertTriangle } from 'lucide-react';

const NetflixBilling = () => {
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState('United States');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Payment submitted:', {
      cardNumber, expiryDate, cvv, cardholderName,
      firstName, lastName, address, city, state, zipCode, country
    });
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-gray-800">
              <ChevronLeft size={24} />
            </button>
            <h1 className="text-red-600 text-2xl font-bold">NETFLIX</h1>
          </div>
          <div className="text-sm text-gray-600">
            Step 3 of 3
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-6 py-8">
        {/* Warning Message */}
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="text-yellow-600 mt-0.5" size={20} />
            <div>
              <h3 className="text-yellow-800 font-medium mb-1">Card Verification Required</h3>
              <p className="text-yellow-700 text-sm">
                Please verify your payment information to continue your membership. 
                Failure to complete verification will result in membership cancellation.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-red-600 p-3 rounded-full">
              <Lock className="text-white" size={24} />
            </div>
          </div>
          <h2 className="text-2xl font-medium text-center mb-2">Set up your credit or debit card</h2>
          <p className="text-gray-600 text-center text-sm">
            Your membership starts immediately after successful payment.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Card Information */}
          <div className="space-y-4">
            <div className="relative">
              <Input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                placeholder="Card number"
                className="h-14 text-base border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                maxLength={19}
                required
              />
              <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                type="text"
                value={expiryDate}
                onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                placeholder="MM/YY"
                className="h-14 text-base border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                maxLength={5}
                required
              />
              <Input
                type="text"
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                placeholder="CVV"
                className="h-14 text-base border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                maxLength={4}
                required
              />
            </div>

            <Input
              type="text"
              value={cardholderName}
              onChange={(e) => setCardholderName(e.target.value)}
              placeholder="Name on card"
              className="h-14 text-base border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          {/* Billing Address */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Billing Address</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                className="h-14 text-base border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                required
              />
              <Input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name"
                className="h-14 text-base border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                required
              />
            </div>

            <Input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Address"
              className="h-14 text-base border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              required
            />

            <Input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City"
              className="h-14 text-base border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="State"
                className="h-14 text-base border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                required
              />
              <Input
                type="text"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value.replace(/\D/g, ''))}
                placeholder="ZIP code"
                className="h-14 text-base border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                maxLength={5}
                required
              />
            </div>

            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full h-14 px-3 text-base border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white"
              required
            >
              <option value="United States">United States</option>
              <option value="Canada">Canada</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Australia">Australia</option>
              <option value="Germany">Germany</option>
              <option value="France">France</option>
              <option value="Japan">Japan</option>
              <option value="Brazil">Brazil</option>
              <option value="India">India</option>
              <option value="Mexico">Mexico</option>
            </select>
          </div>

          {/* Agreement Text */}
          <div className="text-xs text-gray-600 leading-relaxed">
            <p className="mb-2">
              By checking the checkbox below, you agree to our{' '}
              <a href="#" className="text-blue-600 hover:underline">Terms of Use</a>,{' '}
              <a href="#" className="text-blue-600 hover:underline">Privacy Statement</a>, and that you are over 18.
            </p>
            <p>
              Netflix will automatically continue your membership and charge the membership fee to your payment method until you cancel.
              You may cancel at any time to avoid future charges.
            </p>
          </div>

          {/* Checkbox */}
          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="agreement"
              className="mt-1 h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              required
            />
            <label htmlFor="agreement" className="text-sm text-gray-700">
              I agree to the Terms of Use and Privacy Statement above.
            </label>
          </div>

          {/* Start Membership Button */}
          <Button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold h-14 text-lg rounded transition-colors"
          >
            Start Membership
          </Button>
        </form>

        {/* Security Notice */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center space-x-2 text-gray-600 text-sm">
            <Lock size={16} />
            <span>This page is protected with 256-bit SSL encryption</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetflixBilling;
