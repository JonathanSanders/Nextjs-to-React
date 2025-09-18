
'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRightLeft, Copy, Volume2, Loader2, RefreshCw, Upload, Shield, FileText } from 'lucide-react'
import { motion } from 'framer-motion'
import { useToast } from '@/components/ui/use-toast'

interface TranslationFormProps {
  onNewTranslation: (translation: any) => void
}

const LANGUAGES = [
  { code: 'auto', name: 'Detect Language', flag: '🔍' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'th', name: 'Thai', flag: '🇹🇭' },
  { code: 'vi', name: 'Vietnamese', flag: '🇻🇳' },
  { code: 'nl', name: 'Dutch', flag: '🇳🇱' },
  { code: 'tr', name: 'Turkish', flag: '🇹🇷' },
  { code: 'pl', name: 'Polish', flag: '🇵🇱' },
  { code: 'sv', name: 'Swedish', flag: '🇸🇪' },
  { code: 'da', name: 'Danish', flag: '🇩🇰' }
]

export function TranslationForm({ onNewTranslation }: TranslationFormProps) {
  const [sourceText, setSourceText] = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [sourceLang, setSourceLang] = useState('auto')
  const [targetLang, setTargetLang] = useState('en')
  const [isTranslating, setIsTranslating] = useState(false)
  const [detectedLang, setDetectedLang] = useState('')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isFileUploading, setIsFileUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  // Mock translation function - in real implementation, this would call an actual translation API
  const translateText = async () => {
    if (!sourceText.trim()) {
      toast({
        title: "Error",
        description: "Please enter text to translate",
        variant: "destructive",
      })
      return
    }

    setIsTranslating(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock translation (in real app, this would be an actual API call)
    const mockTranslation = `[Translated from ${getLanguageName(sourceLang)} to ${getLanguageName(targetLang)}]: ${sourceText}`
    setTranslatedText(mockTranslation)
    
    // Simulate language detection if auto-detect is used
    if (sourceLang === 'auto') {
      setDetectedLang('en')
    }

    const translation = {
      id: Date.now().toString(),
      sourceText,
      translatedText: mockTranslation,
      sourceLang: sourceLang === 'auto' ? 'en' : sourceLang,
      targetLang,
      timestamp: new Date(),
    }

    onNewTranslation(translation)
    setIsTranslating(false)

    toast({
      title: "Translation Complete",
      description: "Your text has been successfully translated!",
    })
  }

  const getLanguageName = (code: string) => {
    return LANGUAGES.find(lang => lang.code === code)?.name || code
  }

  const swapLanguages = () => {
    if (sourceLang !== 'auto') {
      setSourceLang(targetLang)
      setTargetLang(sourceLang)
      setSourceText(translatedText)
      setTranslatedText(sourceText)
    }
  }

  const copyToClipboard = (text: string, type: 'source' | 'target') => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied!",
      description: `${type === 'source' ? 'Source' : 'Translated'} text copied to clipboard`,
    })
  }

  const speakText = (text: string, langCode: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = langCode
      speechSynthesis.speak(utterance)
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsFileUploading(true)
    setUploadedFile(file)
    
    // Mock file processing - in real implementation, this would send to API for text extraction
    const mockFileText = `[Content from ${file.name}]: This is a mock representation of text extracted from the uploaded file. In a real implementation, this would be the actual text content extracted from documents like PDF, DOCX, TXT, etc.`
    
    setSourceText(mockFileText)
    setIsFileUploading(false)

    toast({
      title: "File Uploaded Successfully",
      description: `${file.name} has been processed and is ready for translation`,
    })

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleFileUploadClick = () => {
    fileInputRef.current?.click()
  }

  const startVerification = () => {
    if (!translatedText.trim()) {
      toast({
        title: "No translation to verify",
        description: "Please translate some text first before starting verification",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Verification Started",
      description: "Your translation has been sent to professional linguists for verification. You'll receive results within minutes.",
    })
  }

  return (
    <div id="translator" className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="shadow-xl border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md">
          <CardContent className="p-6">
            {/* Language Selection */}
            <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  From
                </label>
                <Select value={sourceLang} onValueChange={setSourceLang}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select source language" />
                  </SelectTrigger>
                  <SelectContent>
                    {LANGUAGES.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        <span className="flex items-center gap-2">
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {detectedLang && sourceLang === 'auto' && (
                  <p className="text-sm text-gray-500 mt-1">
                    Detected: {getLanguageName(detectedLang)}
                  </p>
                )}
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={swapLanguages}
                disabled={sourceLang === 'auto'}
                className="rounded-full bg-blue-100 dark:bg-blue-900 hover:bg-blue-200 dark:hover:bg-blue-800 mt-6 md:mt-8"
              >
                <ArrowRightLeft className="h-4 w-4" />
              </Button>

              <div className="flex-1 w-full">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  To
                </label>
                <Select value={targetLang} onValueChange={setTargetLang}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select target language" />
                  </SelectTrigger>
                  <SelectContent>
                    {LANGUAGES.filter(lang => lang.code !== 'auto').map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        <span className="flex items-center gap-2">
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Text Areas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Source Text
                  </label>
                  <div className="flex gap-1">
                    {sourceText && (
                      <>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(sourceText, 'source')}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => speakText(sourceText, sourceLang)}
                        >
                          <Volume2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
                <Textarea
                  placeholder="Enter text to translate or upload a file..."
                  value={sourceText}
                  onChange={(e) => setSourceText(e.target.value)}
                  className="min-h-[200px] resize-none"
                />
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    {uploadedFile && (
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <FileText className="h-3 w-3" />
                        <span>{uploadedFile.name}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    {sourceText.length}/5000 characters
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Translated Text
                  </label>
                  <div className="flex gap-1">
                    {translatedText && (
                      <>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(translatedText, 'target')}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => speakText(translatedText, targetLang)}
                        >
                          <Volume2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
                <Textarea
                  placeholder="Translation will appear here..."
                  value={translatedText}
                  readOnly
                  className="min-h-[200px] resize-none bg-gray-50 dark:bg-gray-700/50"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6">
              {/* File Upload Button */}
              <Button
                onClick={handleFileUploadClick}
                disabled={isFileUploading}
                variant="outline"
                className="w-full sm:w-auto"
              >
                {isFileUploading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing file...
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload File
                  </>
                )}
              </Button>

              {/* Translate Button */}
              <Button
                onClick={translateText}
                disabled={isTranslating || !sourceText.trim()}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-2"
              >
                {isTranslating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Translating...
                  </>
                ) : (
                  'Translate'
                )}
              </Button>

              {/* Verification Button */}
              <Button
                onClick={startVerification}
                disabled={!translatedText.trim()}
                variant="outline"
                className="w-full sm:w-auto border-orange-300 text-orange-700 hover:bg-orange-50"
              >
                <Shield className="mr-2 h-4 w-4" />
                Start Verification
              </Button>
              
              {/* Clear Button */}
              <Button
                variant="ghost"
                onClick={() => {
                  setSourceText('')
                  setTranslatedText('')
                  setDetectedLang('')
                  setUploadedFile(null)
                }}
                className="w-full sm:w-auto"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Clear
              </Button>
            </div>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="*/*"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
