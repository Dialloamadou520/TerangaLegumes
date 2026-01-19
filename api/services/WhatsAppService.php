<?php

class WhatsAppService {
    private $apiUrl;
    private $apiToken;
    private $phoneNumber;
    
    public function __construct() {
        $this->apiUrl = getenv('WHATSAPP_API_URL') ?: 'https://graph.facebook.com/v18.0';
        $this->apiToken = getenv('WHATSAPP_API_TOKEN');
        $this->phoneNumber = getenv('WHATSAPP_PHONE_NUMBER_ID');
        $this->adminPhone = getenv('WHATSAPP_ADMIN_PHONE');
    }
    
    public function sendOrderNotification($orderData) {
        if (empty($this->apiToken) || empty($this->phoneNumber) || empty($this->adminPhone)) {
            error_log("WhatsApp configuration incomplete. Skipping notification.");
            return false;
        }
        
        $message = $this->formatOrderMessage($orderData);
        
        return $this->sendMessage($this->adminPhone, $message);
    }
    
    private function formatOrderMessage($orderData) {
        $message = "🛒 *NOUVELLE COMMANDE*\n\n";
        $message .= "📋 *Commande #" . $orderData['order_id'] . "*\n\n";
        
        $message .= "👤 *Client:*\n";
        $message .= "Nom: " . $orderData['customer']['firstName'] . " " . $orderData['customer']['lastName'] . "\n";
        $message .= "Téléphone: " . $orderData['customer']['phone'] . "\n";
        $message .= "Email: " . $orderData['customer']['email'] . "\n\n";
        
        $message .= "📍 *Livraison:*\n";
        $message .= "Adresse: " . $orderData['customer']['address'] . "\n";
        $message .= "Ville: " . $orderData['customer']['city'] . "\n\n";
        
        $message .= "🛍️ *Articles:*\n";
        foreach ($orderData['items'] as $item) {
            $message .= "• " . $item->name . " x" . $item->quantity . " - " . number_format($item->price * $item->quantity, 0, ',', ' ') . " FCFA\n";
        }
        
        $message .= "\n💰 *Total: " . number_format($orderData['total_amount'], 0, ',', ' ') . " FCFA*\n";
        
        if (!empty($orderData['customer']['notes'])) {
            $message .= "\n📝 *Notes:* " . $orderData['customer']['notes'] . "\n";
        }
        
        $message .= "\n⏰ " . date('d/m/Y à H:i');
        
        return $message;
    }
    
    private function sendMessage($to, $message) {
        $url = $this->apiUrl . "/" . $this->phoneNumber . "/messages";
        
        $data = [
            'messaging_product' => 'whatsapp',
            'to' => $to,
            'type' => 'text',
            'text' => [
                'preview_url' => false,
                'body' => $message
            ]
        ];
        
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Content-Type: application/json',
            'Authorization: Bearer ' . $this->apiToken
        ]);
        
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        
        if ($httpCode >= 200 && $httpCode < 300) {
            return true;
        } else {
            error_log("WhatsApp API Error: " . $response);
            return false;
        }
    }
}
?>
