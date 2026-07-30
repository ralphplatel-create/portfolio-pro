import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiRefreshCw, FiMail } from 'react-icons/fi';
import MessageCard from '../components/MessageCard';
import MessageFilters from '../components/MessageFilters';
import MessageStats from '../components/MessageStats';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { messageService } from '../services/messageService';

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  // Charger les messages au montage
  const loadMessages = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await messageService.getMessages();
      // data.messages est attendu d'après le format JSON
      const msgList = data.messages || [];
      setMessages(msgList);
    } catch (err) {
      setError(err.message || 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  // Appliquer filtres et recherche
  useEffect(() => {
    let result = [...messages];

    // Recherche textuelle
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(term) ||
          m.email.toLowerCase().includes(term) ||
          m.message.toLowerCase().includes(term) ||
          (m.subject && m.subject.toLowerCase().includes(term))
      );
    }

    // Tri par date
    if (filter === 'recent') {
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (filter === 'old') {
      result.sort((a, b) => new Date(a.date) - new Date(b.date));
    }
    // 'all' conserve l'ordre original (probablement le plus récent en premier)

    setFiltered(result);
  }, [messages, searchTerm, filter]);

  // Suppression avec confirmation
  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer définitivement ce message ?')) return;
    try {
      await messageService.deleteMessage(id);
      // Mettre à jour localement
      setMessages((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      alert('Erreur lors de la suppression.');
      console.error(err);
    }
  };

  // Export JSON
  const handleExport = () => {
    messageService.exportMessages(messages);
  };

  // Comptage des nouveaux messages (moins de 24h)
  const newCount = messages.filter(
    (m) => Date.now() - new Date(m.date).getTime() < 24 * 60 * 60 * 1000
  ).length;

  return (
    <div className="bg-gray-950 p-4">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* En-tête */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pt-8"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,255,255,0.5)] flex items-center gap-3">
            <FiMail className="text-cyan-400" />
            Messages reçus
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Gérez les messages envoyés depuis le formulaire de contact.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExport}
            disabled={messages.length === 0}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed text-white px-4 py-2.5 rounded-lg text-sm transition"
          >
            <FiDownload /> Exporter
          </button>
          <button
            onClick={loadMessages}
            className="flex items-center gap-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 px-4 py-2.5 rounded-lg text-sm transition"
          >
            <FiRefreshCw /> Rafraîchir
          </button>
        </div>
      </motion.div>

      {/* États de chargement / erreur */}
      {loading && <LoadingSpinner text="Chargement des messages..." />}

      {!loading && error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-red-400 mb-4">Erreur : {error}</p>
          <button
            onClick={loadMessages}
            className="text-cyan-400 hover:underline"
          >
            Réessayer
          </button>
        </motion.div>
      )}

      {!loading && !error && (
        <>
          {/* Statistiques */}
          <MessageStats total={messages.length} newCount={newCount} />

          {/* Filtres */}
          <MessageFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filter={filter}
            onFilterChange={setFilter}
          />

          {/* Liste des messages */}
          {filtered.length === 0 ? (
            <EmptyState
              title="Aucun message trouvé"
              description={
                messages.length === 0
                  ? "Aucun message n'a encore été envoyé."
                  : 'Essayez de modifier vos critères de recherche.'
              }
            />
          ) : (
            <motion.div
              className="space-y-4"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.05 } },
              }}
            >
              {filtered.map((msg, index) => (
                <MessageCard
                  key={msg.id}
                  message={msg}
                  index={index}
                  onDelete={handleDelete}
                />
              ))}
            </motion.div>
          )}
        </>
      )}
    </div>
    </div>
  );
}