'use client'
import { ConnectWallet, useAddress, useDisconnect, useBalance, useChain, useSwitchChain } from "@thirdweb-dev/react"
import { toast } from 'react-hot-toast'
import * as Dialog from '@radix-ui/react-dialog'
import { X, Copy, ExternalLink, LogOut, Settings } from 'lucide-react'
import { useState, useEffect } from 'react'

const WalletConnect = () => {
  const address = useAddress()
  const disconnect = useDisconnect()
  const { data: balance } = useBalance()
  const chain = useChain()
  const [copied, setCopied] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [autoConnect, setAutoConnect] = useState(false)
  const [preferredWallet, setPreferredWallet] = useState<string | null>(null)
  const [alias, setAlias] = useState<string | null>(null)
  const [sessions, setSessions] = useState<any[]>([])
  const switchChain = useSwitchChain()

  const formattedBalance = (() => {
    try {
      if (!balance?.displayValue) return '0.00000'
      const n = Number(balance.displayValue)
      if (Number.isNaN(n)) return balance.displayValue
      return n.toFixed(5)
    } catch (e) {
      return balance?.displayValue || '0.00000'
    }
  })()

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  useEffect(() => {
    try {
      const raw = localStorage.getItem('wallet_settings')
      if (raw) {
        const s = JSON.parse(raw)
        setAutoConnect(!!s.autoConnect)
        setPreferredWallet(s.preferredWallet || null)
        setAlias(s.alias || null)
      }

      // load WalletConnect style sessions if any (saved by wallet providers)
      const wc = JSON.parse(localStorage.getItem('wc:sessions') || '[]')
      setSessions(Array.isArray(wc) ? wc : [])
    } catch (e) {
      // ignore
    }
  }, [])

  const saveSettings = () => {
    const obj = { autoConnect, preferredWallet, alias }
    localStorage.setItem('wallet_settings', JSON.stringify(obj))
  }

  const handleClearCache = () => {
    if (!confirm('Clear cached wallet sessions and settings?')) return
    localStorage.removeItem('wallet_settings')
    localStorage.removeItem('wc:sessions')
    setSessions([])
    setAutoConnect(false)
    setPreferredWallet(null)
    toast.success('Cache cleared')
  }

    if (!address) {
    return (
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button className="bg-brand-500 text-white hover:bg-brand-600 px-6 py-3 rounded-2xl text-sm font-semibold transition-shadow shadow-soft">
            Connect Wallet
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass p-6 max-w-md w-full z-50">
            <div className="flex justify-between items-center mb-6">
              <Dialog.Title className="text-2xl font-bold text-black">
                Connect Your Wallet
              </Dialog.Title>
              <Dialog.Close asChild>
                <button className="text-gray-500 hover:text-gray-700 transition-colors p-2 rounded-lg hover:bg-gray-100">
                  <X size={24} />
                </button>
              </Dialog.Close>
            </div>
            <div className="w-full rounded-xl flex justify-center items-center">
              <ConnectWallet
                theme="dark"
                btnTitle="Connect Wallet"
                modalSize="wide"
                className="w-full"
              />
            </div>
            <div className="mt-6 text-center text-sm text-gray-600">
              <p>By connecting your wallet, you agree to our</p>
              <div className="flex justify-center gap-2 mt-2">
                <a href="#" className="text-primary hover:text-primary/80 transition-colors">Terms of Service</a>
                <span>and</span>
                <a href="#" className="text-primary hover:text-primary/80 transition-colors">Privacy Policy</a>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/30">
              <h3 className="text-lg font-semibold text-black mb-4">Supported Networks</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/60 p-3 rounded-xl flex items-center gap-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-800 font-medium">Ethereum</span>
                </div>
                <div className="bg-white/60 p-3 rounded-xl flex items-center gap-3">
                  <div className="w-6 h-6 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-800 font-medium">Polygon</span>
                </div>
                <div className="bg-white/60 p-3 rounded-xl flex items-center gap-3">
                  <div className="w-6 h-6 bg-pink-500 rounded-full"></div>
                  <span className="text-gray-800 font-medium">Sepolia</span>
                </div>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    )
  }

  return (
    <div className="relative">
      <button
        className="wallet-rainbow"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="wallet-inner">
          <div className="flex flex-col items-end text-right">
            <span className="text-sm font-medium text-brand-700">
              {formattedBalance} {balance?.symbol}
            </span>
            <span className="text-xs text-brand-500">
              {address.slice(0, 6)}...{address.slice(-4)}
            </span>
          </div>
          <div className="w-3 h-3 bg-brand-500 rounded-full" />
        </span>
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 glass z-50">
          <div className="p-4 border-b border-white/30">
            <div className="text-sm text-brand-700 font-medium">Connected with {chain?.name}</div>
          </div>
          <div className="p-4 space-y-1">
            <button
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-brand-700 hover:bg-brand-50 rounded-xl transition-all duration-200"
              onClick={copyAddress}
            >
              <Copy size={16} />
              <span>{copied ? 'Copied!' : 'Copy Wallet Address'}</span>
            </button>
            <a
              href={`https://eth-sepolia.blockscout.com/address/${address}?tab=txs`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-brand-700 hover:bg-brand-50 rounded-xl transition-all duration-200"
            >
              <ExternalLink size={16} />
              <span>Transaction History</span>
            </a>
            <button
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-brand-700 hover:bg-brand-50 rounded-xl transition-all duration-200"
              onClick={() => setSettingsOpen(true)}
            >
              <Settings size={16} />
              <span>Settings</span>
            </button>
            <div className="h-px bg-white/30 my-2"></div>
            <button
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200"
              onClick={() => {
                disconnect()
                setIsOpen(false)
              }}
            >
              <LogOut size={16} />
              <span>Disconnect</span>
            </button>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      <Dialog.Root open={settingsOpen} onOpenChange={setSettingsOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass p-6 max-w-lg w-full z-50">
            <div className="flex justify-between items-center mb-4">
              <Dialog.Title className="text-2xl font-bold">Wallet Settings</Dialog.Title>
              <Dialog.Close asChild>
                <button className="p-2 rounded-lg hover:bg-gray-100">
                  <X />
                </button>
              </Dialog.Close>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl glass border border-white/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-500">Connected Wallet</div>
                    <div className="font-medium text-brand-700">{address?.slice(0,6)}...{address?.slice(-4)}</div>
                  </div>
                  <div className="flex flex-col items-end">
                    <button onClick={copyAddress} className="text-sm text-primary">{copied ? 'Copied' : 'Copy'}</button>
                    <a className="text-sm text-primary mt-1" href={`https://eth-sepolia.blockscout.com/address/${address}?tab=txs`} target="_blank" rel="noreferrer">View on explorer</a>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl glass border border-white/20">
                <h4 className="font-semibold mb-2">Preferences</h4>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm">Auto-connect on page load</div>
                  <input type="checkbox" checked={autoConnect} onChange={(e) => setAutoConnect(e.target.checked)} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm">Preferred wallet</div>
                  <select value={preferredWallet || ''} onChange={(e) => setPreferredWallet(e.target.value || null)} className="bg-transparent">
                    <option value="">Auto</option>
                    <option value="metamask">MetaMask</option>
                    <option value="walletconnect">WalletConnect</option>
                    <option value="coinbase">Coinbase Wallet</option>
                  </select>
                </div>
                
                <div className="mt-3">
                  <label className="block text-sm text-gray-500 mb-1">Display name (alias)</label>
                  <input
                    type="text"
                    value={alias || ''}
                    onChange={(e) => setAlias(e.target.value)}
                    placeholder="e.g. Jane from NYC"
                    className="w-full rounded-md border border-white/20 bg-transparent px-3 py-2 text-sm"
                  />
                  <p className="text-xs text-gray-400 mt-1">This name will be shown when you post comments.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl glass border border-white/20">
                <h4 className="font-semibold mb-2">Network</h4>
                <div className="flex gap-2">
                  <button className="px-3 py-2 bg-white/10 rounded" onClick={() => switchChain?.(1)}>Ethereum</button>
                  <button className="px-3 py-2 bg-white/10 rounded" onClick={() => switchChain?.(137)}>Polygon</button>
                  <button className="px-3 py-2 bg-white/10 rounded" onClick={() => switchChain?.(11155111)}>Sepolia</button>
                </div>
              </div>

              <div className="p-4 rounded-xl glass border border-white/20">
                <h4 className="font-semibold mb-2">Sessions</h4>
                {sessions.length === 0 ? (
                  <div className="text-sm text-gray-500">No active sessions found.</div>
                ) : (
                  <div className="space-y-2">
                    {sessions.map((s, i) => (
                      <div key={i} className="flex items-center justify-between bg-white/5 p-2 rounded">
                        <div className="text-sm">{s?.peerMeta?.name || s?.topic || `Session ${i+1}`}</div>
                        <div className="flex gap-2">
                          <button className="text-sm text-amber-400" onClick={() => {
                            // revoke session locally
                            const remaining = sessions.filter((_, idx) => idx !== i)
                            localStorage.setItem('wc:sessions', JSON.stringify(remaining))
                            setSessions(remaining)
                          }}>Revoke</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-3">
                  <button className="text-sm text-red-500" onClick={handleClearCache}>Clear cache</button>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <button className="px-4 py-2 rounded bg-brand-500 text-white" onClick={() => { saveSettings(); setSettingsOpen(false); }}>Save</button>
                <Dialog.Close asChild>
                  <button className="px-4 py-2 rounded bg-white/10">Cancel</button>
                </Dialog.Close>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}

export default WalletConnect