"use client";

import React, { useState } from "react";
import { MessageCircle, X, Send, Mail } from "lucide-react";
import "./ChatWidget.css";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="chat-widget-container">
      {isOpen && (
        <div className="chat-panel slide-up">
          <div className="chat-header">
            <h4>Royal Client Service</h4>
            <button className="chat-close" onClick={() => setIsOpen(false)}>
              <X size={18} />
            </button>
          </div>
          <div className="chat-body">
            <p>Welcome to Cleopatra. How may we assist you today?</p>
            <div className="chat-options">
               <a href="https://wa.me/61402740953" target="_blank" rel="noreferrer" className="chat-btn whatsapp-btn">
                 <MessageCircle size={16} /> Contact via WhatsApp
               </a>
               <a href="mailto:cleopatra.silveraustralia@gmail.com" className="chat-btn email-btn">
                 <Mail size={16} /> Send an Email
               </a>
            </div>
            <p className="chat-status">We typically reply within a few hours.</p>
          </div>
        </div>
      )}
      
      <button 
        className={`chat-toggle-btn ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}
