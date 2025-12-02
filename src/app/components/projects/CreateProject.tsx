"use client"

import React, { useState } from 'react'
import { useCrowdfunding } from '@/app/hooks/useCrowdfunding'
import { useRouter } from 'next/navigation'
import { UploadImage } from '../ui/upload-image'
import { ethers } from 'ethers'
import { Slider } from '../ui/slider'

interface CreateCampaignArgs {
  owner: string
  title: string
  description: string
  target: ethers.BigNumber
  deadline: number
  image: string
  profitDistributionPeriod: number
  fixedProfitShare: string
}

const CreateProject = () => {
  const router = useRouter()
  const { createNewCampaign, address } = useCrowdfunding()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [fixedProfitShare, setFixedProfitShare] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    target: '',
    deadline: '',
    image: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      if (!address) {
        throw new Error('Please connect your wallet first')
      }

      if (!formData.image) {
        throw new Error('Please upload an image for the project')
      }

      const deadline = Math.floor(Date.now() / 1000) + (parseInt(formData.deadline) * 24 * 60 * 60)
      const targetInWei = ethers.utils.parseEther(formData.target)
      const profitDistributionPeriod = 30 * 24 * 60 * 60 // 30 days in seconds

      const args: CreateCampaignArgs = {
        owner: address,
        title: formData.title,
        description: formData.description,
        target: targetInWei,
        deadline: deadline,
        image: formData.image,
        profitDistributionPeriod: profitDistributionPeriod,
        fixedProfitShare: fixedProfitShare
      }

      await createNewCampaign(args)

      router.push('/projects')
    } catch (error: any) {
      console.error('Error creating project:', error)
      setError(error.message || 'An error occurred while creating the project')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="max-w-4xl mx-auto p-8 mt-12">
      <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg">
      <h1 className="text-3xl font-bold text-brand-700 mb-4">Launch Your Project</h1>
      <p className="text-sm text-brand-600 mb-6">Share your vision with the world. Fill in your project details and connect your wallet to launch a decentralized fundraising campaign on FundMatrix.</p>

      <form onSubmit={handleSubmit} className="max-w-full space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="title" className="block text-sm font-medium text-brand-700">
              Project Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 input-gradient-left border border-white/20 rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-brand-300 transition-shadow shadow-sm placeholder:text-muted-foreground inner-shadow"
              placeholder="Enter project title"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="target" className="block text-sm font-medium text-brand-700">
              Target Amount (ETH)
            </label>
              <input
              type="number"
              id="target"
              name="target"
              value={formData.target}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
                className="w-full px-4 py-3 input-gradient-left border border-white/20 rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-brand-300 transition-shadow shadow-sm placeholder:text-muted-foreground inner-shadow"
              placeholder="Enter target amount"
            />
            <p className="text-sm text-muted-foreground">Example: Enter 1.5 for 1.5 ETH</p>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="description" className="block text-sm font-medium text-brand-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={5}
                className="w-full px-4 py-3 input-gradient-left border border-white/20 rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-brand-300 transition-shadow shadow-sm placeholder:text-muted-foreground inner-shadow"
            placeholder="Describe your project in detail"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="deadline" className="block text-sm font-medium text-brand-700">
              Deadline (days)
            </label>
            <input
              type="number"
              id="deadline"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              required
              min="1"
              className="w-full px-4 py-3 input-gradient-left border border-white/20 rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-brand-300 transition-shadow shadow-sm placeholder:text-muted-foreground inner-shadow"
              placeholder="Enter number of days for fundraising"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-brand-700">
              Fixed Profit Share
            </label>
            <input
              type="text"
              value={fixedProfitShare}
              onChange={(e) => setFixedProfitShare(e.target.value)}
              className="w-full px-4 py-3 input-gradient-left border border-white/20 rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-brand-300 transition-shadow shadow-sm placeholder:text-muted-foreground inner-shadow"
              placeholder="Example: 20% per year or 0.5 ETH per month"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-brand-700">
            Project Image
          </label>
          <div className="p-4 border border-white/10 rounded-xl bg-white/40">
            <UploadImage onImageUploaded={(url) => setFormData(prev => ({ ...prev, image: url }))} />
          </div>
        </div>

        <div className="space-y-2">
          <div className="space-y-2 mt-2">
            <p className="text-sm text-muted-foreground">
              The fixed profit you commit to pay investors, independent of project revenue
            </p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 space-y-2">
                <p className="text-sm text-red-700 font-medium">
                  * Important Note:
                </p>
                <ul className="text-sm text-red-600 list-disc list-inside space-y-1">
                  <li>This is your commitment to a fixed profit paid to investors, regardless of project profit or loss</li>
                  <li>In addition to fixed profit, you may negotiate profit-sharing terms with investors separately</li>
                  <li>Profit-sharing negotiations are handled separately and do not affect the fixed profit commitment</li>
                </ul>
              </div>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
            <p className="text-destructive">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 px-4 rounded-2xl font-semibold transition-colors transition-transform duration-200 ${
            isLoading
              ? 'bg-muted/30 text-muted-foreground cursor-not-allowed'
              : 'rainbow-btn'
          }`}
        >
            <span className="btn-inner">{isLoading ? 'Creating...' : 'Create Project'}</span>
        </button>
      </form>
      </div>
    </div>
  )
}

export default CreateProject
