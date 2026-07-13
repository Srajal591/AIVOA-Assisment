/**
 * ChatPanel Component
 * Full AI chat interface: messages, input, entity extraction, suggestions
 */
import { useState, useRef, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Send, RefreshCw, Bot, Sparkles } from 'lucide-react'
import { useChat } from '../../hooks/useChat'
import ChatMessage from './ChatMessage'
import TypingIndicator from './TypingIndicator'
import SuggestedPrompts from './SuggestedPrompts'
import EntityCard from './EntityCard'
import { SUGGESTED_PROMPTS } from '../../constants'

const WelcomeMessage = () => (
  <div className="flex flex-col items-center justify-center h-full py-8 px-4 text-center">
    <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-violet-600 rounded-2xl flex items-center justify-center mb-4 shadow-glow">
      <Bot className="w-7 h-7 text-white" />
    </div>
    <h3 className="font-bold text-surface-800 mb-1.5">AI CRM Assistant</h3>
    <p className="text-xs text-surface-400 max-w-[220px] leading-relaxed mb-5">
      Describe your HCP visit in natural language and I'll extract and log all the details automatically.
    </p>
    <div className="flex items-center gap-1.5 text-xs text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full">
      <Sparkles className="w-3 h-3" />
      <span className="font-medium">Powered by Groq + LangGraph</span>
    </div>
  </div>
)

const ChatPanel = () => {
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const {
    messages,
    extractedEntities,
    suggestions,
    isTyping,
    sendMessage,
    applyToForm,
    resetChat,
  } = useChat()

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSend = async () => {
    const text = input.trim()
    if (!text || isTyping) return
    setInput('')
    await sendMessage(text)
    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handlePromptSelect = (prompt) => {
    setInput(prompt)
    inputRef.current?.focus()
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-surface-100 shadow-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-surface-100 bg-gradient-to-r from-primary-600 to-violet-600">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">AI Assistant</p>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              <p className="text-[10px] text-white/70">Groq • gemma2-9b-it</p>
            </div>
          </div>
        </div>
        <button
          onClick={resetChat}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          title="Reset conversation"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <WelcomeMessage />
        ) : (
          messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))
        )}

        {/* Typing indicator */}
        <AnimatePresence>
          {isTyping && <TypingIndicator />}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Entity Card */}
      <EntityCard
        entities={extractedEntities}
        onAutoFill={applyToForm}
        onDismiss={() => {}}
      />

      {/* Suggested Prompts */}
      {messages.length === 0 && (
        <SuggestedPrompts
          prompts={SUGGESTED_PROMPTS.slice(0, 4)}
          onSelect={handlePromptSelect}
        />
      )}
      {messages.length > 0 && suggestions.length > 0 && (
        <SuggestedPrompts prompts={suggestions} onSelect={handlePromptSelect} />
      )}

      {/* Input */}
      <div className="p-3 border-t border-surface-100 bg-surface-50">
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your HCP visit... (Enter to send)"
            disabled={isTyping}
            rows={2}
            className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-surface-200 rounded-xl 
                       resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                       transition-all duration-200 disabled:opacity-50 placeholder-surface-400"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="w-10 h-10 bg-primary-600 hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed
                       text-white rounded-xl flex items-center justify-center transition-all duration-200
                       flex-shrink-0 shadow-sm hover:shadow-md active:scale-95"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatPanel
