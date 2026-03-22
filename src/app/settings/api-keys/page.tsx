"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Key, Plus, Copy, Trash2, Eye, EyeOff } from "lucide-react";
import DashboardSidebar from "@/components/layout/dashboard-sidebar";
import { useAuth } from "@/lib/auth-context";
import { toast } from "@/hooks/use-toast";

interface ApiKey {
  id: string;
  name: string;
  key: string;
  created: string;
  lastUsed: string | null;
}

export default function ApiKeysPage() {
  const { user, status } = useAuth();
  const router = useRouter();
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set());
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([
    {
      id: "1",
      name: "Development",
      key: "sk_dev_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      created: "2024-01-15",
      lastUsed: "2 hours ago",
    },
    {
      id: "2",
      name: "Production",
      key: "sk_prod_yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy",
      created: "2024-02-01",
      lastUsed: "5 minutes ago",
    },
  ]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]);

  if (status === "loading" || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const toggleKeyVisibility = (id: string) => {
    setVisibleKeys((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const copyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    toast({
      title: "Copied!",
      description: "API key copied to clipboard.",
    });
  };

  const handleCreateKey = () => {
    if (!newKeyName.trim()) {
      toast({
        title: "Error",
        description: "Please enter a name for the API key.",
        variant: "destructive",
      });
      return;
    }

    const newKey: ApiKey = {
      id: String(Date.now()),
      name: newKeyName.trim(),
      key: `sk_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`,
      created: new Date().toISOString().split("T")[0],
      lastUsed: null,
    };

    setApiKeys((prev) => [...prev, newKey]);
    setNewKeyName("");
    setShowCreateDialog(false);
    toast({
      title: "API Key Created",
      description: `"${newKey.name}" has been created. Make sure to copy the key as it won't be shown again.`,
    });
  };

  const handleDeleteKey = (id: string) => {
    setApiKeys((prev) => prev.filter((k) => k.id !== id));
    toast({
      title: "API Key Deleted",
      description: "The API key has been permanently deleted.",
    });
  };

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">API Keys</h1>
              <p className="text-muted-foreground">
                Manage your API keys for programmatic access.
              </p>
            </div>
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create API Key
            </Button>
          </div>

          {showCreateDialog && (
            <Card>
              <CardHeader>
                <CardTitle>Create New API Key</CardTitle>
                <CardDescription>
                  Give your API key a descriptive name to help you identify it later.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-3">
                  <Input
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    placeholder="e.g., Production API"
                    onKeyDown={(e) => e.key === "Enter" && handleCreateKey()}
                  />
                  <Button onClick={handleCreateKey}>Create</Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowCreateDialog(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Your API Keys</CardTitle>
              <CardDescription>
                {apiKeys.length} key{apiKeys.length !== 1 ? "s" : ""} configured
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {apiKeys.map((apiKey) => (
                <div
                  key={apiKey.id}
                  className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Key className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{apiKey.name}</p>
                      <p className="font-mono text-xs text-muted-foreground">
                        {visibleKeys.has(apiKey.id) ? apiKey.key : "••••••••••••••••••••••••••••••••"}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          Created {apiKey.created}
                        </span>
                        {apiKey.lastUsed && (
                          <>
                            <span className="text-xs text-muted-foreground">·</span>
                            <span className="text-xs text-muted-foreground">
                              Last used {apiKey.lastUsed}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {apiKey.key.startsWith("sk_prod") ? "Production" : "Development"}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleKeyVisibility(apiKey.id)}
                      aria-label="Toggle visibility"
                    >
                      {visibleKeys.has(apiKey.id) ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyKey(apiKey.key)}
                      aria-label="Copy key"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteKey(apiKey.id)}
                      className="text-destructive hover:text-destructive"
                      aria-label="Delete key"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}

              {apiKeys.length === 0 && (
                <div className="py-8 text-center text-sm text-muted-foreground">
                  <Key className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
                  <p>No API keys yet.</p>
                  <p className="mt-1">Create your first API key to get started.</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>API Documentation</CardTitle>
              <CardDescription>
                Learn how to use your API keys to access the SaaSKit API.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm font-medium">Quick Start</p>
                <pre className="mt-2 overflow-x-auto text-xs">
{`curl -X GET https://api.saaskit.dev/v1/user \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}
                </pre>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Include your API key in the Authorization header as a Bearer token.
                Keep your API keys secure and never expose them in client-side code.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
