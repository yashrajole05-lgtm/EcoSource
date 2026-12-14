import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Send, X, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import {
  appendChat,
  createLead,
  getConversation,
  listBiogasGuides,
  listCategories,
  listMaterials,
  listPurchaseOrders,
  listRFQs,
  listShipments,
  listSuppliers,
  platformStats,
  saveConversation,
} from '@/data/store';
import { formatINR } from '@/utils/format';
import type { ChatConversation, ChatMessage, LeadType } from '@/types';
import { Button } from '@/components/ui';

type LeadStep = 'idle' | 'type' | 'name' | 'email' | 'mobile' | 'company' | 'details' | 'consent';

interface LeadDraftState {
  step: LeadStep;
  type?: LeadType;
  name?: string;
  email?: string;
  mobile?: string;
  companyName?: string;
  detailsText?: string;
}

function makeMsg(role: 'user' | 'assistant', content: string, links?: { label: string; to: string }[]): ChatMessage {
  return {
    id: `msg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    role,
    content,
    links,
    timestamp: new Date().toISOString(),
  };
}

export function EcoBot() {
  const { user } = useAuth();
  const convId = user ? `conv-${user.id}` : 'conv-guest';
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const existing = getConversation(convId);
    if (existing?.messages.length) return existing.messages;
    return [
      makeMsg(
        'assistant',
        user
          ? `Namaste ${user.name.split(' ')[0]}! I am EcoBot. Ask me about materials, suppliers, your RFQs/orders/shipments, biogas projects, or say "create lead" to submit an inquiry.`
          : 'Namaste! I am EcoBot. Ask me about biomass materials, Indian suppliers, biogas services, or start a buyer, supplier, or logistics inquiry.',
        user
          ? undefined
          : [
              { label: 'Explore Marketplace', to: '/materials' },
              { label: 'Biogas Services', to: '/biogas' },
            ]
      ),
    ];
  });
  const [leadDraft, setLeadDraft] = useState<LeadDraftState>({ step: 'idle' });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const existing = getConversation(convId);
    if (existing?.messages.length) {
      setMessages(existing.messages);
    } else {
      const greeting = makeMsg(
        'assistant',
        user
          ? `Namaste ${user.name.split(' ')[0]}! I am EcoBot. Ask me about materials, suppliers, your RFQs/orders/shipments, biogas projects, or say "create lead" to submit an inquiry.`
          : 'Namaste! I am EcoBot. Ask me about biomass materials, Indian suppliers, biogas services, or start a buyer, supplier, or logistics inquiry.',
        user
          ? undefined
          : [
              { label: 'Explore Marketplace', to: '/materials' },
              { label: 'Biogas Services', to: '/biogas' },
            ]
      );
      setMessages([greeting]);
    }
    setLeadDraft({ step: 'idle' });
  }, [convId, user]);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const quickPrompts = useMemo(() => {
    if (user?.role === 'logistics') {
      return ['Show available transport jobs', 'How do I submit proof of delivery?', 'Register a logistics lead'];
    }
    if (user?.role === 'supplier') {
      return ['How do I add a product?', 'Show open RFQs', 'I want to submit an inquiry'];
    }
    if (user?.role === 'buyer') {
      return ['Show biomass briquette prices', 'Track my shipments', 'Biogas installation guide', 'Create buyer inquiry'];
    }
    return ['Show biomass briquettes', 'Verified suppliers', 'Biogas installation info', 'Submit a buyer/supplier lead'];
  }, [user?.role]);

  const pushMessage = (msg: ChatMessage) => {
    setMessages((prev) => [...prev, msg]);
    const conv: ChatConversation = getConversation(convId) ?? {
      id: convId,
      userId: user?.id,
      messages: [],
      updatedAt: new Date().toISOString(),
    };
    conv.userId = user?.id;
    appendChat(conv.id, msg);
  };

  const resetChat = () => {
    const greeting = makeMsg('assistant', 'Conversation cleared. How can I help you today?');
    setMessages([greeting]);
    setLeadDraft({ step: 'idle' });
    saveConversation({
      id: convId,
      userId: user?.id,
      messages: [greeting],
      updatedAt: new Date().toISOString(),
    });
  };

  const handleLeadFlow = (text: string): ChatMessage | null => {
    const lower = text.toLowerCase().trim();
    if (lower === 'cancel' && leadDraft.step !== 'idle') {
      setLeadDraft({ step: 'idle' });
      return makeMsg('assistant', 'Inquiry cancelled. Feel free to ask anything else!');
    }

    if (leadDraft.step === 'idle') {
      const wantsLead =
        lower.includes('lead') ||
        lower.includes('inquiry') ||
        lower.includes('enquiry') ||
        lower.includes('callback') ||
        lower.includes('contact sales') ||
        lower.includes('register interest') ||
        lower.includes('partner with');
      if (!wantsLead) return null;

      let detectedType: LeadType | undefined;
      if (lower.includes('supplier') || lower.includes('sell')) detectedType = 'supplier';
      else if (lower.includes('logistics') || lower.includes('transport') || lower.includes('fleet')) detectedType = 'logistics';
      else if (lower.includes('buyer') || lower.includes('buy') || lower.includes('procure')) detectedType = 'buyer';

      if (detectedType) {
        if (user) {
          setLeadDraft({
            step: 'details',
            type: detectedType,
            name: user.name,
            email: user.email,
            mobile: user.phone ? `${user.countryCode ?? '+91'} ${user.phone}` : '',
            companyName: user.organizationName ?? '',
          });
          return makeMsg(
            'assistant',
            `Got it — creating a ${detectedType} inquiry for ${user.name} (${user.organizationName ?? user.email}). Please share the material, quantity/capacity, location, or requirements.`
          );
        }
        setLeadDraft({ step: 'name', type: detectedType });
        return makeMsg('assistant', `Sure! Let's capture your ${detectedType} inquiry. What is your full name? (Type "cancel" anytime to stop.)`);
      }

      setLeadDraft({ step: 'type' });
      return makeMsg('assistant', 'I can submit an inquiry for our team. Are you inquiring as a **buyer**, **supplier**, or **logistics** partner?');
    }

    if (leadDraft.step === 'type') {
      const type: LeadType = lower.includes('sup') || lower.includes('sell')
        ? 'supplier'
        : lower.includes('log') || lower.includes('trans') || lower.includes('fleet')
        ? 'logistics'
        : 'buyer';
      if (user) {
        setLeadDraft({
          step: 'details',
          type,
          name: user.name,
          email: user.email,
          mobile: user.phone ? `${user.countryCode ?? '+91'} ${user.phone}` : '',
          companyName: user.organizationName ?? '',
        });
        return makeMsg(
          'assistant',
          `Selected ${type} inquiry. Using your profile (${user.name}, ${user.organizationName ?? user.email}). Please tell me your material, volume/capacity, and city.`
        );
      }
      setLeadDraft({ step: 'name', type });
      return makeMsg('assistant', `Great (${type}). What is your full name?`);
    }

    if (leadDraft.step === 'name') {
      setLeadDraft((d) => ({ ...d, step: 'email', name: text.trim() }));
      return makeMsg('assistant', 'What is your work email address?');
    }

    if (leadDraft.step === 'email') {
      if (!text.includes('@')) {
        return makeMsg('assistant', 'Please enter a valid email address (e.g. name@company.in).');
      }
      setLeadDraft((d) => ({ ...d, step: 'mobile', email: text.trim() }));
      return makeMsg('assistant', 'What is your 10-digit mobile number?');
    }

    if (leadDraft.step === 'mobile') {
      const digits = text.replace(/\D/g, '');
      if (digits.length < 10) {
        return makeMsg('assistant', 'Please enter a valid 10-digit Indian mobile number.');
      }
      setLeadDraft((d) => ({ ...d, step: 'company', mobile: text.trim() }));
      return makeMsg('assistant', 'What is your company or organisation name?');
    }

    if (leadDraft.step === 'company') {
      setLeadDraft((d) => ({ ...d, step: 'details', companyName: text.trim() }));
      return makeMsg(
        'assistant',
        leadDraft.type === 'logistics'
          ? 'Which routes/cities, fleet capacity, and vehicle types do you operate?'
          : leadDraft.type === 'supplier'
          ? 'Which materials do you supply, monthly capacity, and plant location?'
          : 'Which materials, quantity (MT/KL), and delivery city are you looking for?'
      );
    }

    if (leadDraft.step === 'details') {
      setLeadDraft((d) => ({ ...d, step: 'consent', detailsText: text.trim() }));
      return makeMsg('assistant', 'Do you consent to EcoSource storing these details so our team can contact you? Reply **yes** to submit.');
    }

    if (leadDraft.step === 'consent') {
      if (!['yes', 'y', 'ok', 'sure', 'confirm', 'agree'].some((w) => lower.includes(w))) {
        setLeadDraft({ step: 'idle' });
        return makeMsg('assistant', 'Consent not confirmed, so the lead was not saved. Let me know if you want to start again.');
      }

      const lead = createLead({
        type: leadDraft.type ?? 'buyer',
        name: leadDraft.name ?? 'Visitor',
        email: leadDraft.email ?? '',
        mobile: leadDraft.mobile ?? '+91 98000 00000',
        companyName: leadDraft.companyName ?? 'Not specified',
        details: { requirements: leadDraft.detailsText ?? '' },
        conversationSummary: leadDraft.detailsText ?? 'Submitted via EcoBot',
        consent: true,
      });
      setLeadDraft({ step: 'idle' });
      return makeMsg(
        'assistant',
        `Thank you! Your inquiry has been logged with reference **${lead.id}**. An EcoSource coordinator will reach out shortly.`,
        user?.role === 'admin' ? [{ label: 'View in Admin Leads', to: '/app/admin/leads' }] : undefined
      );
    }

    return null;
  };

  const answerFromStore = (text: string): ChatMessage => {
    const leadReply = handleLeadFlow(text);
    if (leadReply) return leadReply;

    const q = text.toLowerCase();
    const materials = listMaterials();
    const suppliers = listSuppliers();
    const categories = listCategories();
    const guides = listBiogasGuides();
    const stats = platformStats();

    // Check matching materials by name, category, or location
    const matchedMaterials = materials.filter(
      (m) =>
        q.includes(m.name.toLowerCase()) ||
        m.name.toLowerCase().split(/[\s()]+/).some((w) => w.length > 3 && q.includes(w)) ||
        q.includes(m.category.toLowerCase())
    );

    if (q.includes('briquette') || q.includes('pellet') || q.includes('bagasse') || q.includes('straw') || q.includes('parali') || q.includes('biochar') || q.includes('chip') || q.includes('husk') || q.includes('bio-cng') || q.includes('biodiesel') || q.includes('price') || q.includes('material') || q.includes('product')) {
      const list = (matchedMaterials.length ? matchedMaterials : materials).slice(0, 4);
      const summary = list
        .map((m) => `• ${m.name} (${m.location}) — ${formatINR(m.price)}/${m.uom}, MOQ ${m.moq} ${m.uom}, Stock ${m.availableStock.toLocaleString('en-IN')} ${m.uom}`)
        .join('\n');
      return makeMsg(
        'assistant',
        `Here are matching materials currently listed on EcoSource:\n${summary}`,
        [
          { label: 'Browse Marketplace', to: user ? '/app/marketplace' : '/materials' },
          ...(user?.role === 'supplier' ? [{ label: 'Manage My Products', to: '/app/supplier/products' }] : []),
        ]
      );
    }

    if (q.includes('categor')) {
      return makeMsg(
        'assistant',
        `Active categories (${categories.length}): ${categories.map((c) => c.name).join(', ')}.`,
        [{ label: 'Open Marketplace', to: user ? '/app/marketplace' : '/materials' }]
      );
    }

    if (q.includes('supplier') || q.includes('vendor') || q.includes('verified')) {
      const verified = suppliers.filter((s) => s.verification === 'verified');
      const lines = verified.slice(0, 4).map((s) => `• ${s.name} (${s.location}) — ${s.industry}`).join('\n');
      return makeMsg(
        'assistant',
        `We currently have ${verified.length} verified suppliers across India:\n${lines}`,
        [{ label: 'View Suppliers', to: user ? '/app/suppliers' : '/suppliers' }]
      );
    }

    if (q.includes('biogas') || q.includes('cbg') || q.includes('digester')) {
      const titles = guides.slice(0, 3).map((g) => `• ${g.title}`).join('\n');
      return makeMsg(
        'assistant',
        `EcoSource offers biogas installation guidance and project tracking:\n${titles}`,
        [
          { label: 'Biogas Guides', to: '/biogas' },
          ...(user && (user.role === 'buyer' || user.role === 'admin')
            ? [{ label: user.role === 'admin' ? 'Admin Biogas Queue' : 'My Biogas Requests', to: user.role === 'admin' ? '/app/admin/biogas' : '/app/biogas' }]
            : [{ label: 'Sign in to Request', to: '/login' }]),
        ]
      );
    }

    if (q.includes('shipment') || q.includes('track') || q.includes('logistics') || q.includes('delivery') || q.includes('job') || q.includes('pod')) {
      const shipments = listShipments(user);
      if (user) {
        const preview = shipments.slice(0, 3).map((s) => `• ${s.trackingNumber} (${s.poNumber}): ${s.status} · ${s.pickupLocation} → ${s.destination}`).join('\n');
        return makeMsg(
          'assistant',
          shipments.length
            ? `You have ${shipments.length} shipment(s) in view:\n${preview}`
            : 'No shipments are assigned to your workspace yet.',
          [
            { label: user.role === 'logistics' ? 'Logistics Dashboard' : 'View Shipments', to: user.role === 'logistics' ? '/app/logistics' : '/app/shipments' },
          ]
        );
      }
      return makeMsg(
        'assistant',
        `EcoSource tracks ${stats.shipments} shipments from pickup to Proof of Delivery (requested → assigned → picked-up → in-transit → delivered). Logistics partners can register directly.`,
        [{ label: 'Register as Logistics Partner', to: '/register?role=logistics' }]
      );
    }

    if (q.includes('rfq') || q.includes('quote') || q.includes('order') || q.includes('payment') || q.includes('invoice')) {
      if (user) {
        const rfqs = listRFQs(user);
        const pos = listPurchaseOrders(user);
        return makeMsg(
          'assistant',
          `In your ${user.role} workspace: ${rfqs.length} RFQ(s) and ${pos.length} purchase order(s).`,
          user.role === 'buyer'
            ? [
                { label: 'RFQs', to: '/app/rfqs' },
                { label: 'Purchase Orders', to: '/app/purchase-orders' },
                { label: 'Payments & Invoices', to: '/app/payments' },
              ]
            : user.role === 'supplier'
            ? [
                { label: 'RFQ Inbox', to: '/app/supplier/rfqs' },
                { label: 'Purchase Orders', to: '/app/supplier/orders' },
              ]
            : [{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }]
        );
      }
      return makeMsg(
        'assistant',
        'Buyers post structured RFQs, compare quotations, negotiate terms, issue POs with GST invoices, and track delivery. Sign in with a demo account or create an account to try it.',
        [{ label: 'Sign In', to: '/login' }, { label: 'Register', to: '/register' }]
      );
    }

    if (q.includes('stat') || q.includes('platform') || q.includes('how')) {
      return makeMsg(
        'assistant',
        `EcoSource currently hosts ${stats.verifiedSuppliers} verified suppliers, ${stats.products} listed materials, ${stats.orders} purchase orders, and ${stats.shipments} tracked shipments across India. You can also ask me to "create lead" to speak with our team.`,
        [{ label: 'How It Works', to: '/how-it-works' }]
      );
    }

    return makeMsg(
      'assistant',
      `I can help you check live material prices (${stats.products} listings), find verified Indian suppliers (${stats.verifiedSuppliers}), learn about biogas plants, track shipments, or capture a buyer/supplier/logistics inquiry (say "create lead"). What would you like to check?`,
      [{ label: 'Marketplace', to: user ? '/app/marketplace' : '/materials' }]
    );
  };

  const send = (textToSend?: string) => {
    const content = (textToSend ?? input).trim();
    if (!content) return;
    setInput('');
    const userMsg = makeMsg('user', content);
    pushMessage(userMsg);
    const reply = answerFromStore(content);
    pushMessage(reply);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[500px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-sage-200 bg-white shadow-pop">
          <div className="flex items-center justify-between bg-forest-800 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-none">EcoBot</p>
                <p className="text-[11px] text-forest-100 mt-0.5">Live catalog & inquiry assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={resetChat} title="Reset chat" className="rounded-md p-1.5 text-forest-100 hover:bg-white/10">
                <RotateCcw className="h-4 w-4" />
              </button>
              <button onClick={() => setOpen(false)} title="Close" className="rounded-md p-1.5 text-forest-100 hover:bg-white/10">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-sage-50/70 p-3.5 text-sm scrollbar-thin">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-forest-700 text-white rounded-br-sm'
                      : 'border border-sage-200 bg-white text-ink-800 rounded-bl-sm shadow-soft'
                  }`}
                >
                  <p className="leading-relaxed">{m.content}</p>
                  {m.links && m.links.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.links.map((l) => (
                        <Link
                          key={l.to + l.label}
                          to={l.to}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-md bg-forest-50 px-2 py-1 text-xs font-medium text-forest-800 hover:bg-forest-100"
                        >
                          {l.label} <ArrowRight className="h-3 w-3" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {leadDraft.step === 'idle' && (
            <div className="flex gap-1.5 overflow-x-auto border-t border-sage-100 bg-white px-3 py-2 scrollbar-thin">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => send(p)}
                  className="shrink-0 rounded-full border border-sage-200 bg-sage-50 px-2.5 py-1 text-xs text-ink-700 hover:border-forest-300 hover:bg-forest-50"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex items-center gap-2 border-t border-sage-200 bg-white p-2.5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={leadDraft.step !== 'idle' ? 'Type your reply (or "cancel")...' : 'Ask EcoBot or type "create lead"...'}
              className="h-9 flex-1 rounded-lg border border-sage-200 px-3 text-sm focus:border-forest-500 focus:outline-none"
            />
            <Button type="submit" size="sm" className="h-9 px-3" aria-label="Send message">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-forest-700 px-4 py-3 text-sm font-semibold text-white shadow-pop transition hover:bg-forest-800"
        >
          <Sparkles className="h-4 w-4" />
          <span>Ask EcoBot</span>
        </button>
      )}
    </div>
  );
}
