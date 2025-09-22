"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/Button";
import {
  Bell,
  X,
  Check,
  AlertCircle,
  Info,
  CheckCircle,
  Clock,
  FileText,
  Calculator,
  Building2,
  TrendingUp,
  Settings,
  Archive,
  Trash2,
  Filter,
} from "lucide-react";
import { toast } from "react-hot-toast";

interface Notification {
  id: string;
  type: "info" | "success" | "warning" | "error" | "system";
  category: "financial" | "tax" | "report" | "system" | "business";
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  isArchived: boolean;
  priority: "low" | "medium" | "high" | "urgent";
  actionUrl?: string;
  actionLabel?: string;
  relatedEntity?: {
    type: "business" | "report" | "file" | "user";
    id: string;
    name: string;
  };
}

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationCenter({
  isOpen,
  onClose,
}: NotificationCenterProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<"all" | "unread" | "archived">("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  // Mock notifications data
  const mockNotifications: Notification[] = [
    {
      id: "notif-1",
      type: "success",
      category: "report",
      title: "Rapport généré avec succès",
      message:
        "Le rapport de bilan SYSCOHADA pour TechCorp Inc. a été généré et est prêt au téléchargement.",
      timestamp: "2024-01-15T10:30:00Z",
      isRead: false,
      isArchived: false,
      priority: "medium",
      actionUrl: "/reports/balance-sheet-2024-01.pdf",
      actionLabel: "Télécharger",
      relatedEntity: {
        type: "business",
        id: "business-1",
        name: "TechCorp Inc.",
      },
    },
    {
      id: "notif-2",
      type: "warning",
      category: "tax",
      title: "Échéance fiscale approche",
      message:
        "La déclaration de TVA pour le mois de janvier doit être soumise avant le 15 février 2024.",
      timestamp: "2024-01-10T09:00:00Z",
      isRead: false,
      isArchived: false,
      priority: "high",
      actionUrl: "/tax-calculations",
      actionLabel: "Calculer TVA",
    },
    {
      id: "notif-3",
      type: "info",
      category: "financial",
      title: "Nouveau bilan disponible",
      message:
        "Les données financières de décembre 2024 ont été mises à jour. Vous pouvez maintenant générer le bilan.",
      timestamp: "2024-01-08T14:20:00Z",
      isRead: true,
      isArchived: false,
      priority: "medium",
      actionUrl: "/financial-statements",
      actionLabel: "Voir bilan",
    },
    {
      id: "notif-4",
      type: "error",
      category: "system",
      title: "Erreur de synchronisation",
      message:
        "La synchronisation avec le système comptable a échoué. Veuillez réessayer ou contacter le support.",
      timestamp: "2024-01-07T16:45:00Z",
      isRead: false,
      isArchived: false,
      priority: "urgent",
      actionUrl: "/settings/integrations",
      actionLabel: "Paramètres",
    },
    {
      id: "notif-5",
      type: "success",
      category: "business",
      title: "Nouvelle entreprise ajoutée",
      message:
        "L'entreprise FinancePlus Ltd. a été ajoutée avec succès à votre portefeuille.",
      timestamp: "2024-01-05T11:15:00Z",
      isRead: true,
      isArchived: false,
      priority: "low",
      relatedEntity: {
        type: "business",
        id: "business-2",
        name: "FinancePlus Ltd.",
      },
    },
    {
      id: "notif-6",
      type: "info",
      category: "system",
      title: "Mise à jour système",
      message:
        "Une nouvelle version de la plateforme DSF est disponible avec des améliorations de performance.",
      timestamp: "2024-01-03T08:00:00Z",
      isRead: true,
      isArchived: true,
      priority: "low",
    },
  ];

  useEffect(() => {
    setNotifications(mockNotifications);
  }, []);

  const filteredNotifications = notifications.filter((notif) => {
    if (filter === "unread" && notif.isRead) return false;
    if (filter === "archived" && !notif.isArchived) return false;
    if (filter === "all" && notif.isArchived) return false;
    if (categoryFilter !== "all" && notif.category !== categoryFilter)
      return false;
    return true;
  });

  const unreadCount = notifications.filter(
    (n) => !n.isRead && !n.isArchived
  ).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notif) => ({ ...notif, isRead: true }))
    );
    toast.success("Toutes les notifications marquées comme lues");
  };

  const archiveNotification = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, isArchived: true } : notif
      )
    );
    toast.success("Notification archivée");
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
    toast.success("Notification supprimée");
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "warning":
        return <AlertCircle className="h-5 w-5 text-yellow-600" />;
      case "error":
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      case "info":
        return <Info className="h-5 w-5 text-blue-600" />;
      default:
        return <Bell className="h-5 w-5 text-gray-600" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "financial":
        return <TrendingUp className="h-4 w-4" />;
      case "tax":
        return <Calculator className="h-4 w-4" />;
      case "report":
        return <FileText className="h-4 w-4" />;
      case "business":
        return <Building2 className="h-4 w-4" />;
      default:
        return <Settings className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "border-l-red-500 bg-red-50";
      case "high":
        return "border-l-orange-500 bg-orange-50";
      case "medium":
        return "border-l-blue-500 bg-blue-50";
      default:
        return "border-l-gray-300 bg-gray-50";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return "Il y a quelques minutes";
    } else if (diffInHours < 24) {
      return `Il y a ${Math.floor(diffInHours)} heure(s)`;
    } else if (diffInHours < 48) {
      return "Hier";
    } else {
      return date.toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center space-x-2">
              <Bell className="h-5 w-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">
                Notifications
              </h2>
              {unreadCount > 0 && (
                <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                  {unreadCount}
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              {unreadCount > 0 && (
                <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                  <Check className="h-4 w-4" />
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Filters */}
          <div className="p-4 border-b bg-gray-50">
            <div className="flex space-x-2 mb-3">
              {["all", "unread", "archived"].map((filterType) => (
                <Button
                  key={filterType}
                  variant={filter === filterType ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(filterType as any)}
                >
                  {filterType === "all"
                    ? "Toutes"
                    : filterType === "unread"
                    ? "Non lues"
                    : "Archivées"}
                </Button>
              ))}
            </div>
            <div className="flex space-x-2">
              {["all", "financial", "tax", "report", "business", "system"].map(
                (cat) => (
                  <Button
                    key={cat}
                    variant={categoryFilter === cat ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setCategoryFilter(cat)}
                    className="flex items-center space-x-1"
                  >
                    {cat !== "all" && getCategoryIcon(cat)}
                    <span className="text-xs">
                      {cat === "all"
                        ? "Tout"
                        : cat === "financial"
                        ? "Finance"
                        : cat === "tax"
                        ? "Fiscal"
                        : cat === "report"
                        ? "Rapport"
                        : cat === "business"
                        ? "Entreprise"
                        : "Système"}
                    </span>
                  </Button>
                )
              )}
            </div>
          </div>

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-8">
                <Bell className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucune notification
                </h3>
                <p className="text-gray-600">
                  {filter === "unread"
                    ? "Toutes vos notifications ont été lues"
                    : filter === "archived"
                    ? "Aucune notification archivée"
                    : "Vous n'avez aucune notification pour le moment"}
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                {filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border-l-4 hover:bg-gray-50 cursor-pointer ${
                      !notification.isRead ? "bg-white" : "bg-gray-50"
                    } ${getPriorityColor(notification.priority)}`}
                    onClick={() =>
                      !notification.isRead && markAsRead(notification.id)
                    }
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        {getTypeIcon(notification.type)}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4
                              className={`text-sm font-medium ${
                                !notification.isRead
                                  ? "text-gray-900"
                                  : "text-gray-700"
                              }`}
                            >
                              {notification.title}
                            </h4>
                            {!notification.isRead && (
                              <div className="w-2 h-2 bg-blue-600 rounded-full" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            {notification.message}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-xs text-gray-500">
                              {getCategoryIcon(notification.category)}
                              <span>{formatDate(notification.timestamp)}</span>
                              {notification.relatedEntity && (
                                <>
                                  <span>•</span>
                                  <span>{notification.relatedEntity.name}</span>
                                </>
                              )}
                            </div>
                            {notification.priority === "urgent" && (
                              <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                                Urgent
                              </span>
                            )}
                          </div>
                          {notification.actionUrl && (
                            <div className="mt-2">
                              <Button variant="outline" size="sm">
                                {notification.actionLabel || "Voir"}
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 ml-2">
                        {!notification.isArchived && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              archiveNotification(notification.id);
                            }}
                          >
                            <Archive className="h-4 w-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(notification.id);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t bg-gray-50">
            <div className="flex justify-between items-center text-sm text-gray-600">
              <span>{filteredNotifications.length} notification(s)</span>
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4 mr-1" />
                Paramètres
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
