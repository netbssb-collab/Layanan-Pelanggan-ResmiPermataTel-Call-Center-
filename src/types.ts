export type TransferChannel = 'BI-FAST' | 'Online (Realtime)' | 'SKN / LLG' | 'RTGS' | 'PermataMobile X' | 'PermataNet' | 'ATM Permata';

export type TransferStatusType = 'PENDING' | 'REVERSED' | 'SUCCESS' | 'FAILED_DEBITED' | 'MAINTENANCE';

export interface PendingTransferData {
  referenceNo: string;
  senderAccount: string;
  senderName: string;
  destinationBank: string;
  recipientAccount: string;
  recipientName: string;
  amount: number;
  channel: TransferChannel;
  transactionTime: string;
  notes?: string;
}

export interface DiagnosticResult {
  status: TransferStatusType;
  title: string;
  probability: 'Sangat Tinggi' | 'Sedang' | 'Rendah';
  estimatedResolutionTime: string;
  rootCause: string;
  description: string;
  recommendedSteps: string[];
  officialContactAdvice: string;
}

export interface VerificationResult {
  query: string;
  isOfficial: boolean;
  type: 'PHONE' | 'EMAIL' | 'WEBSITE' | 'WHATSAPP' | 'UNKNOWN';
  statusLabel: string;
  details: string;
  warningMessage?: string;
  officialAlternative?: string;
}

export interface ComplaintTicket extends PendingTransferData {
  ticketId: string;
  createdAt: string;
  status: 'TERKIRIM' | 'DALAM_PROSES' | 'SELESAI';
  responseEstimate: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  sources?: string[];
}
