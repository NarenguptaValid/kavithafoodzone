
import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Utensils,
  Layers,
  Images,
  Info,
  Clock,
  Armchair,
  MessageSquare,
  Languages,
  MapPin,
  BarChart3,
  ArrowUpRight,
  Plus,
  Trash2,
  Save,
  Pencil,
  Check,
  LogOut,
  Star,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Brand } from "./shared";
import { restaurant, sampleMenu } from "@/data/restaurant";

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const sections = [
  ["Overview", LayoutDashboard],
  ["Menu management", Utensils],
  ["Food categories", Layers],
  ["Gallery management", Images],
  ["Restaurant information", Info],
  ["Opening hours", Clock],
  ["Services & facilities", Armchair],
  ["Review moderation", MessageSquare],
  ["Languages", Languages],
  ["Location settings", MapPin],
  ["Analytics", BarChart3],
] as const;

type PreviewItem = {
  id: string;
  name: string;
  description: string;
  session: string;
  category: string;
  price: string;
};

type Review = {
  _id: string;
  name: string;
  topic: string;
  rating: number;
  message: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};

type ReviewStatus = "pending" | "approved" | "rejected";

const blank: PreviewItem = {
  id: "",
  name: "",
  description: "",
  session: "morning",
  category: "Tiffins",
  price: "",
};

export function AdminPage() {
  const [section, setSection] = useState("Overview");

  // Existing preview states
  const [menu, setMenu] = useState<PreviewItem[]>(
    sampleMenu.map((i) => ({ ...i, price: "" })),
  );
  const [categories, setCategories] = useState(["Tiffins"]);
  const [category, setCategory] = useState("");
  const [editing, setEditing] = useState<PreviewItem | null>(null);
  const [message, setMessage] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);

  const [info, setInfo] = useState({
    name: restaurant.name,
    address: restaurant.address,
    tagline: restaurant.tagline,
    phone: "",
  });

  const [hours, setHours] = useState({
    morningStart: "06:00",
    morningEnd: "11:00",
    eveningStart: "16:00",
    eveningEnd: "21:00",
  });

  const [services, setServices] = useState<string[]>([
    ...restaurant.services,
  ]);
  const [map, setMap] = useState("");

  // Admin authentication
  const [authStatus, setAuthStatus] = useState<
    "checking" | "authenticated" | "unauthenticated"
  >("checking");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Review moderation
  const [reviewStatus, setReviewStatus] =
    useState<ReviewStatus>("pending");

  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [updatingReview, setUpdatingReview] = useState<string | null>(
    null,
  );

  // Verify existing login session
  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const response = await fetch(`${API_BASE}/api/admin/session`, {
          method: "GET",
          credentials: "include",
        });

        if (!active) return;

        setAuthStatus(
          response.ok ? "authenticated" : "unauthenticated",
        );
      } catch {
        if (!active) return;

        setAuthStatus("unauthenticated");
        setLoginError(
          "Unable to connect to the server. Check that the backend is running.",
        );
      }
    }

    checkSession();

    return () => {
      active = false;
    };
  }, []);

  // Admin login
  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoginError("");
    setLoginLoading(true);

    try {
      const response = await fetch(`${API_BASE}/api/admin/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      setAuthStatus("authenticated");
      setPassword("");
      setEmail("");
    } catch (error) {
      setLoginError(
        error instanceof Error
          ? error.message
          : "Unable to log in. Please try again.",
      );
    } finally {
      setLoginLoading(false);
    }
  }

  // Admin logout
  async function handleLogout() {
    try {
      await fetch(`${API_BASE}/api/admin/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout error:", error);
    }

    setAuthStatus("unauthenticated");
    setReviews([]);
    setReviewError("");
    setSection("Overview");
  }

  // Load reviews
  async function loadReviews() {
    setReviewsLoading(true);
    setReviewError("");

    try {
      const response = await fetch(
        `${API_BASE}/api/admin/reviews?status=${reviewStatus}`,
        {
          method: "GET",
          credentials: "include",
        },
      );

      if (response.status === 401) {
        setAuthStatus("unauthenticated");
        throw new Error("Your session has expired. Please log in again.");
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load reviews.");
      }

      setReviews(data.reviews || []);
    } catch (error) {
      setReviews([]);

      setReviewError(
        error instanceof Error
          ? error.message
          : "Unable to load reviews.",
      );
    } finally {
      setReviewsLoading(false);
    }
  }

  // Load reviews when opening moderation or changing tabs
  useEffect(() => {
    if (
      authStatus === "authenticated" &&
      section === "Review moderation"
    ) {
      loadReviews();
    }
  }, [authStatus, section, reviewStatus]);

  // Approve or reject a review
  async function updateReviewStatus(
    reviewId: string,
    status: "approved" | "rejected",
  ) {
    setUpdatingReview(reviewId);
    setReviewError("");

    try {
      const response = await fetch(
        `${API_BASE}/api/admin/reviews/${reviewId}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        },
      );

      if (response.status === 401) {
        setAuthStatus("unauthenticated");
        throw new Error("Your session has expired. Please log in again.");
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update review.");
      }

      await loadReviews();
    } catch (error) {
      setReviewError(
        error instanceof Error
          ? error.message
          : "Unable to update review.",
      );
    } finally {
      setUpdatingReview(null);
    }
  }

  function saved() {
    setMessage(
      "Preview updated for this visit. Nothing has been published or saved to a server.",
    );
  }

  function saveItem() {
    if (!editing?.name.trim()) return;

    const item = {
      ...editing,
      id: editing.id || `preview-${Date.now()}`,
    };

    setMenu((old) =>
      old.some((i) => i.id === item.id)
        ? old.map((i) => (i.id === item.id ? item : i))
        : [...old, item],
    );

    setEditing(null);
    saved();
  }

  // Session verification screen
  if (authStatus === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Checking owner session...</p>
      </div>
    );
  }

  // Login screen
  if (authStatus === "unauthenticated") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="w-full max-w-md rounded-xl border border-border bg-card p-8 shadow-lg">
          <div className="mb-8 flex justify-center">
            <Brand />
          </div>

          <div className="mb-6 text-center">
            <p className="eyebrow text-primary mb-2">
              KAVITHAFOODZONE
            </p>
            <h1 className="text-2xl font-bold">Owner Login</h1>
            <p className="text-sm text-muted-foreground mt-2">
              Sign in to access your restaurant dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <label className="block text-sm font-medium">
              Owner email
              <input
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-md border border-border bg-background px-3 py-3"
                placeholder="Enter your owner email"
              />
            </label>

            <label className="block text-sm font-medium">
              Password
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-md border border-border bg-background px-3 py-3"
                placeholder="Enter your password"
              />
            </label>

            {loginError && (
              <p role="alert" className="text-sm text-destructive">
                {loginError}
              </p>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={loginLoading}
            >
              {loginLoading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/" className="text-sm text-primary hover:underline">
              Return to website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Brand />

        <div className="mt-6 text-xs text-muted-foreground">
          OWNER WORKSPACE
        </div>

        <nav className="admin-nav" aria-label="Owner dashboard">
          {sections.map(([name, Icon]) => (
            <Button
              key={name}
              variant={section === name ? "default" : "ghost"}
              onClick={() => {
                setSection(name);
                setMessage("");
              }}
            >
              <Icon size={16} />
              {name}
            </Button>
          ))}
        </nav>

        <div className="mt-auto pt-6">
          <Button
            variant="outline"
            className="w-full"
            onClick={handleLogout}
          >
            <LogOut size={16} />
            Logout
          </Button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-top">
          <div>
            <p className="eyebrow text-primary mb-3">
              KAVITHAFOODZONE
            </p>
            <h1>{section}</h1>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={handleLogout}>
              <LogOut size={16} />
              Logout
            </Button>

            <Button asChild variant="outline">
              <Link to="/">
                View website
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>

        {message && (
          <div role="status" className="admin-toast">
            <Check className="inline mr-2" size={14} />
            {message}
          </div>
        )}

        {section === "Overview" && (
          <>
            <div className="admin-stats">
              <div className="stat">
                <span>Sample menu items</span>
                <strong>{menu.length}</strong>
                <span>Awaiting confirmed menu</span>
              </div>

              <div className="stat">
                <span>Illustrative photos</span>
                <strong>{photos.length}</strong>
                <span>Ready for real photography</span>
              </div>

              <div className="stat">
                <span>Website reviews</span>
                <strong>—</strong>
                <span>Review moderation section</span>
              </div>
            </div>

            <section className="admin-panel">
              <h2>Your restaurant, at a glance</h2>

              {[
                [
                  "Menu & pricing",
                  "Add your confirmed dishes and prices.",
                  "Menu management",
                ],
                [
                  "Real photography",
                  "Replace illustrative food images.",
                  "Gallery management",
                ],
                [
                  "Location",
                  "Add the owner-verified Google Maps link.",
                  "Location settings",
                ],
              ].map(([title, copy, target]) => (
                <div className="admin-row" key={title}>
                  <div>
                    <strong className="text-sm">{title}</strong>
                    <p>{copy}</p>
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => setSection(target || "Overview")}
                  >
                    Manage
                    <ArrowUpRight />
                  </Button>
                </div>
              ))}
            </section>
          </>
        )}

        {section === "Menu management" && (
          <section className="admin-panel">
            <div className="flex items-center justify-between mb-6">
              <h2>Menu preview</h2>

              <Button onClick={() => setEditing({ ...blank })}>
                <Plus />
                Add item
              </Button>
            </div>

            {menu.map((item) => (
              <div key={item.id} className="admin-row">
                <div>
                  <strong className="text-sm">{item.name}</strong>
                  <p>
                    {item.category} · {item.session} ·{" "}
                    {item.price
                      ? `₹${item.price}`
                      : "Price not supplied"}{" "}
                    · Sample
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={`Edit ${item.name}`}
                    onClick={() => setEditing({ ...item })}
                  >
                    <Pencil />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => {
                      setMenu(menu.filter((i) => i.id !== item.id));
                      saved();
                    }}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </div>
            ))}
          </section>
        )}

        {section === "Food categories" && (
          <section className="admin-panel">
            <h2>Food categories</h2>

            <form
              className="flex gap-3 max-w-lg"
              onSubmit={(e) => {
                e.preventDefault();

                if (
                  category.trim() &&
                  !categories.includes(category.trim())
                ) {
                  setCategories([...categories, category.trim()]);
                  setCategory("");
                  saved();
                }
              }}
            >
              <input
                aria-label="New category"
                className="border border-border bg-card rounded px-3 min-w-0 flex-1"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />

              <Button type="submit">
                <Plus />
                Add category
              </Button>
            </form>

            {categories.map((c) => (
              <div key={c} className="admin-row">
                <strong className="text-sm">{c}</strong>

                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Remove ${c} category`}
                  onClick={() => {
                    setCategories(categories.filter((i) => i !== c));
                    saved();
                  }}
                >
                  <Trash2 />
                </Button>
              </div>
            ))}
          </section>
        )}

        {section === "Gallery management" && (
          <section className="admin-panel">
            <h2>Gallery preview</h2>

            <p className="body-copy mb-6">
              Local previews only. Cloudinary uploads are not connected.
            </p>

            <div className="admin-gallery">
              {photos.map((url, i) => (
                <div key={url}>
                  <img src={url} alt={`Gallery preview ${i + 1}`} />

                  <Button
                    variant="ghost"
                    onClick={() => {
                      setPhotos(photos.filter((p) => p !== url));
                      saved();
                    }}
                  >
                    <Trash2 />
                    Remove
                  </Button>
                </div>
              ))}
            </div>

            <label className="upload-input">
              Preview an image

              <input
                className="block mt-3"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  if (!file.type.startsWith("image/")) {
                    setMessage("Please choose an image.");
                    return;
                  }

                  const reader = new FileReader();

                  reader.onload = () => {
                    if (typeof reader.result === "string") {
                      setPhotos((p) => [...p, reader.result as string]);
                      saved();
                    }
                  };

                  reader.readAsDataURL(file);
                }}
              />
            </label>
          </section>
        )}

        {section === "Restaurant information" && (
          <form
            className="admin-form"
            onSubmit={(e) => {
              e.preventDefault();
              saved();
            }}
          >
            {(Object.keys(info) as (keyof typeof info)[]).map((k) => (
              <label key={k} className="capitalize">
                {k}

                <input
                  value={info[k]}
                  onChange={(e) =>
                    setInfo({ ...info, [k]: e.target.value })
                  }
                  type={k === "phone" ? "tel" : "text"}
                />
              </label>
            ))}

            <Button type="submit" className="justify-self-start">
              <Save />
              Update preview
            </Button>
          </form>
        )}

        {section === "Opening hours" && (
          <form
            className="admin-form"
            onSubmit={(e) => {
              e.preventDefault();
              saved();
            }}
          >
            {(Object.keys(hours) as (keyof typeof hours)[]).map((k) => (
              <label key={k}>
                {k.replace(/([A-Z])/g, " $1")}

                <input
                  type="time"
                  required
                  value={hours[k]}
                  onChange={(e) =>
                    setHours({ ...hours, [k]: e.target.value })
                  }
                />
              </label>
            ))}

            <Button type="submit" className="justify-self-start">
              <Save />
              Update preview
            </Button>
          </form>
        )}

        {section === "Services & facilities" && (
          <section className="admin-panel">
            <h2>Current facilities</h2>

            {restaurant.services.map((s) => (
              <label key={s} className="admin-row cursor-pointer">
                <span className="text-sm">{s}</span>

                <input
                  type="checkbox"
                  checked={services.includes(s)}
                  onChange={(e) => {
                    setServices(
                      e.target.checked
                        ? [...services, s]
                        : services.filter((i) => i !== s),
                    );
                    saved();
                  }}
                />
              </label>
            ))}

            <h2 className="mt-10">Coming soon</h2>

            {restaurant.comingSoon.map((s) => (
              <div key={s} className="admin-row">
                <span className="text-sm">{s}</span>

                <span className="text-xs text-primary">
                  Not active · Owner confirmation required
                </span>
              </div>
            ))}
          </section>
        )}

        {section === "Review moderation" && (
          <section className="admin-panel">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2>Customer reviews</h2>
                <p className="body-copy mt-2">
                  Manage website-submitted customer reviews.
                  Google reviews remain separate.
                </p>
              </div>

              <Button
                variant="outline"
                onClick={loadReviews}
                disabled={reviewsLoading}
              >
                <RefreshCw
                  className={reviewsLoading ? "animate-spin" : ""}
                />
                Refresh
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {(
                ["pending", "approved", "rejected"] as ReviewStatus[]
              ).map((status) => (
                <Button
                  key={status}
                  type="button"
                  variant={
                    reviewStatus === status ? "default" : "outline"
                  }
                  onClick={() => setReviewStatus(status)}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Button>
              ))}
            </div>

            {reviewError && (
              <div role="alert" className="admin-toast">
                {reviewError}
              </div>
            )}

            {reviewsLoading ? (
              <div className="empty-state">
                <RefreshCw className="animate-spin" size={30} />
                <h3>Loading reviews...</h3>
              </div>
            ) : reviews.length === 0 ? (
              <div className="empty-state">
                <MessageSquare size={38} />
                <h3>No {reviewStatus} reviews</h3>
                <p>Reviews in this category will appear here.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <article
                    key={review._id}
                    className="rounded-lg border border-border p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">{review.name}</h3>

                        <p className="text-xs text-muted-foreground mt-1">
                          {review.topic} ·{" "}
                          {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div
                        className="flex items-center gap-1"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from(
                          { length: review.rating },
                          (_, i) => (
                            <Star
                              key={i}
                              size={15}
                              className="fill-current text-primary"
                            />
                          ),
                        )}

                        <span className="text-sm ml-1">
                          {review.rating}/5
                        </span>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed mt-4 whitespace-pre-wrap">
                      {review.message}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-5">
                      {reviewStatus !== "approved" && (
                        <Button
                          size="sm"
                          disabled={updatingReview === review._id}
                          onClick={() =>
                            updateReviewStatus(review._id, "approved")
                          }
                        >
                          <Check size={15} />
                          Approve
                        </Button>
                      )}

                      {reviewStatus !== "rejected" && (
                        <Button
                          size="sm"
                          variant="destructive"
                          disabled={updatingReview === review._id}
                          onClick={() =>
                            updateReviewStatus(review._id, "rejected")
                          }
                        >
                          <Trash2 size={15} />
                          Reject
                        </Button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {section === "Languages" && (
          <section className="admin-panel">
            <h2>Website languages</h2>

            {[
              ["English", "en"],
              ["తెలుగు — Telugu", "te"],
              ["हिन्दी — Hindi", "hi"],
            ].map(([name, code]) => (
              <div className="admin-row" key={code}>
                <span>{name}</span>
                <span className="text-xs text-leaf">Available</span>
              </div>
            ))}

            <p className="body-copy mt-8">
              Translation editing and publishing will use the owner's
              backend. The public language selector works now.
            </p>
          </section>
        )}

        {section === "Location settings" && (
          <form
            className="admin-form"
            onSubmit={(e) => {
              e.preventDefault();
              saved();
            }}
          >
            <label>
              Verified Google Maps URL

              <input
                type="url"
                value={map}
                onChange={(e) => setMap(e.target.value)}
                placeholder="https://maps.google.com/…"
              />
            </label>

            <p className="body-copy">
              Map embed, directions and location QR code await the
              owner's verified URL. Preview changes do not alter the
              public website.
            </p>

            <Button type="submit" className="justify-self-start">
              <Save />
              Update preview
            </Button>
          </form>
        )}

        {section === "Analytics" && (
          <section className="empty-state">
            <BarChart3 size={38} />
            <h3>No analytics connected</h3>
            <p>
              Visitor counts and trends will appear when real tracking
              is connected. No invented metrics are displayed.
            </p>
          </section>
        )}
      </main>

      <Dialog
        open={Boolean(editing)}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
      >
        <DialogContent>
          <DialogTitle>
            {editing?.id ? "Edit sample item" : "Add preview item"}
          </DialogTitle>

          <DialogDescription>
            Local preview only. This does not publish an actual menu
            offering.
          </DialogDescription>

          {editing && (
            <form
              className="admin-form"
              onSubmit={(e) => {
                e.preventDefault();
                saveItem();
              }}
            >
              <label>
                Name

                <input
                  required
                  value={editing.name}
                  onChange={(e) =>
                    setEditing({ ...editing, name: e.target.value })
                  }
                />
              </label>

              <label>
                Description

                <input
                  value={editing.description}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      description: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Category

                <select
                  value={editing.category}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      category: e.target.value,
                    })
                  }
                >
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>

              <label>
                Session

                <select
                  value={editing.session}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      session: e.target.value,
                    })
                  }
                >
                  <option value="morning">Morning</option>
                  <option value="evening">Evening / night</option>
                </select>
              </label>

              <label>
                Price (₹, optional)

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={editing.price}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      price: e.target.value,
                    })
                  }
                />
              </label>

              <Button type="submit">
                <Save />
                Save preview
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
