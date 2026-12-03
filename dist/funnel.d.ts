export type StageType = 'work' | 'won' | 'lost';
export interface Rule { id?: string; on?: boolean; when: 'enter' | 'idle' | 'reply' | 'silent'; hours?: number; action: 'msg' | 'task' | 'notify' | 'assign' | 'bot' | 'move'; value?: string }
export interface Stage { id: string; name: string; type: StageType; color?: string; limitHours?: number; required?: string[]; rules?: Rule[] }
export interface Config {
  currency?: string;
  funnels: { id: string; name: string; stages: Stage[] }[];
  fields?: { id: string; name: string; type: 'text' | 'number' | 'date' | 'select'; opts?: string }[];
  bot?: string;
  notify?: { id: 'lead' | 'reply' | 'wait' | 'win24' | 'task' | 'stuck' | 'block' | 'won' | 'day'; name: string; to: 'who' | 'head' | 'chat'; on: boolean }[];
  teamChat?: string;
  quiet?: { on: boolean; from: string; to: string };
  sources?: { id: string; name: string; type?: 'bot' | 'business' | 'channel' | 'group'; start?: string; on: boolean; funnel: string; who: 'turn' | 'free' | string; first: 'bot' | 'man' }[];
  team?: { id: string; name: string; on: boolean; role: string; tg?: string; ok?: boolean }[];
  lostReasons?: string[];
  templates?: { id: string; name: string; text: string }[];
}
export interface Message { id?: string; from: 'client' | 'manager' | 'note' | 'system'; text: string; kind?: 'text' | 'voice' | 'photo' | 'file' | 'contact'; duration?: number; url?: string; at?: string; author?: string | null }
export interface Task { id?: string; text: string; due: string; done: boolean }
export interface TelegramUser { id?: string | number | null; username?: string | null; blocked?: boolean; started?: boolean }
export interface Lead {
  telegram?: TelegramUser;
  id?: string; name: string; phone?: string; funnel?: string; stage?: string; maxStage?: string; source?: string; assignee?: string; bot?: boolean;
  values?: Record<string, string | number>; createdAt?: string; stageSince?: string; lostReason?: string | null; messages?: Message[]; tasks?: Task[];
}
export interface FunnelData { config?: Config; leads?: Lead[]; funnel?: string }
export type FunnelEvent =
  | { type: 'lead.created'; lead: Lead }
  | { type: 'lead.moved'; leadId: string; funnel: string; from: string; to: string; lostReason: string | null }
  | { type: 'lead.updated'; leadId: string; changes: Partial<Lead> }
  | { type: 'lead.deleted'; leadId: string }
  | { type: 'lead.tasks'; leadId: string; tasks: Task[] }
  | { type: 'message.send'; leadId: string; messageId: string; text: string; auto: boolean; kind: 'text' | 'photo' | 'file'; file: File | null; channel: 'bot' | 'business' | 'channel' | 'group'; telegramId: string | null }
  | { type: 'contact.request'; leadId: string; telegramId: string | null }
  | { type: 'note.added'; leadId: string; text: string }
  | { type: 'config.changed'; config: Config };
export interface SalesFunnelElement extends HTMLElement {
  data: FunnelData;
  addLead(lead: Lead): string;
  updateLead(id: string, patch: Partial<Lead>): void;
  removeLead(id: string): void;
  receiveMessage(id: string, message: string | Partial<Message>): void;
  openLead(id: string): boolean;
  refresh(): void;
}
export interface MountOptions {
  data?: FunnelData; theme?: 'light' | 'dark' | 'auto'; sections?: ('leads' | 'stats' | 'set')[]; rules?: 'on' | 'off';
  telegram?: 'auto' | 'off'; colors?: 'telegram' | 'own'; 'undo-ms'?: number; 'back-button'?: boolean; onEvent?: (e: FunnelEvent) => void;
}
declare global { interface Window { SalesFunnel: { version: string; mount(where: string | Element, options?: MountOptions): SalesFunnelElement } } }
