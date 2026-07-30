// Service centralisé pour les appels API liés aux messages

const API_BASE = '/api';

export const messageService = {
  /**
   * Récupère la liste de tous les messages
   * @returns {Promise<{success: boolean, messages: Array}>}
   */
  async getMessages() {
    const response = await fetch(`${API_BASE}/messages`);
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des messages');
    }
    return response.json();
  },

  /**
   * Supprime un message par son identifiant
   * @param {string} id
   * @returns {Promise<{success: boolean}>}
   */
  async deleteMessage(id) {
    const response = await fetch(`${API_BASE}/messages/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Erreur lors de la suppression du message');
    }
    return response.json();
  },

  /**
   * Télécharge un fichier JSON contenant la liste des messages
   * @param {Array} messages - Tableau des messages à exporter
   */
  exportMessages(messages) {
    const dataStr = JSON.stringify(messages, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `messages_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};