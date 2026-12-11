
import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import {
  Sun, Moon, Star, MessageSquare, Phone, Truck, Leaf,
  Clock, Award, MapPin, QrCode, ExternalLink, Send,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { restaurant } from "@/data/restaurant";
import { menuItems } from "@/data/menuItems";
import { Shell, Reveal, VegBadge, MapPanel } from "./shared";
import {
  AnimatedTitle, ScrollScene, NextPage, RocketReturn,
} from "./scene";

type Session = "morning" | "evening";
type ReviewTab = "google" | "website";
type ReviewTopic = "Hotel" | "Website" | "Both";

interface FoodItem {
  name: string;
  image: string;
  priority?: boolean;
}

interface FoodCardProps {
  item: FoodItem;
  index: number;
  reduced: boolean;
}

interface ApprovedReview {
  _id: string;
  name: string;
  topic: ReviewTopic;
  rating: number;
  message: string;
  createdAt: string;
}

const GOOGLE_REVIEWS_URL = "https://share.google/CwcY35qNCkLauhvQp";

const REVIEWS_API_URL =
  `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/reviews`;

const cardStyle = {
  minWidth: 0,
  overflow: "hidden" as const,
  borderRadius: "24px",
  background: "#ffffff",
  color: "#43291f",
  border: "1px solid rgba(67,41,31,0.08)",
  boxShadow: "0 10px 30px rgba(67,41,31,0.10)",
  display: "flex",
  flexDirection: "column" as const,
  height: "100%",
};

const imageStyle = {
  position: "relative" as const,
  width: "100%",
  aspectRatio: "4 / 3",
  overflow: "hidden",
  borderRadius: "24px",
  background: "#fff2dc",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
  gap: "24px",
  marginTop: "36px",
  alignItems: "stretch",
};

const primaryButtonStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "9px",
  padding: "14px 22px",
  border: "none",
  borderRadius: "999px",
  background: "#A92127",
  color: "#ffffff",
  fontWeight: 700,
  textDecoration: "none",
  cursor: "pointer",
  fontSize: "14px",
};

const inputStyle = {
  width: "100%",
  padding: "13px 15px",
  borderRadius: "12px",
  border: "1px solid rgba(67,41,31,0.2)",
  background: "#ffffff",
  color: "#43291f",
  fontSize: "14px",
  outline: "none",
};

function FoodCard({ item, index, reduced }: FoodCardProps) {
  return (
    <Reveal>
      <motion.div
        style={cardStyle}
        whileHover={reduced ? undefined : { y: -7 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          style={imageStyle}
          initial={reduced ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: index * 0.04 }}
        >
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              position: "absolute",
              inset: 0,
              objectFit: "cover",
              borderRadius: "24px",
            }}
          />

          {item.priority && (
            <span style={{
              position: "absolute", top: "12px", left: "12px",
              display: "inline-flex", alignItems: "center", gap: "5px",
              padding: "8px 11px", borderRadius: "30px",
              background: "#f4b52b", color: "#43291f",
              fontSize: "11px", fontWeight: 700,
            }}>
              <Award size={14} /> Top Priority
            </span>
          )}

          <span style={{
            position: "absolute", right: "12px", bottom: "12px",
            display: "inline-flex", alignItems: "center", gap: "5px",
            padding: "8px 11px", borderRadius: "30px",
            background: "#ffffff", color: "#43834a",
            fontSize: "11px", fontWeight: 700,
          }}>
            <Leaf size={13} /> Pure Veg
          </span>
        </motion.div>

        <div style={{
          padding: "17px 18px 20px", minHeight: "88px",
          display: "flex", flexDirection: "column",
          justifyContent: "center", flex: 1,
        }}>
          <h3 style={{
            margin: 0, fontSize: "18px", lineHeight: 1.4,
            fontWeight: 750, color: "#43291f",
          }}>
            {item.name}
          </h3>
          <span style={{
            display: "block", marginTop: "7px",
            fontSize: "12px", color: "#806d60",
          }}>
            Freshly prepared
          </span>
        </div>
      </motion.div>
    </Reveal>
  );
}

export function HomePage() {
  const { t } = useTranslation();

  return (
    <Shell>
      <ScrollScene home>
        <div className="eyebrow">{t("pure")}</div>
        <AnimatedTitle text={"Kavitha\nfoodzone."} className="chapter-hero-title" />
        <p className="chapter-copy">{t("tiffinLine")}</p>
        <span className="illustration-note">{t("illustrative Photography")}</span>
      </ScrollScene>
      <NextPage to="/menu" label="menu" />
    </Shell>
  );
}

export function MenuPage() {
  const { t } = useTranslation();
  const [session, setSession] = useState<Session>("morning");
  const reduced = useReducedMotion();
  const items: FoodItem[] = menuItems[session];

  return (
    <Shell>
      <section className="chapter-page page-width">
        <AnimatedTitle text={t("menu")} className="chapter-title" />

        <div className="filter-row mt-8">
          {(["morning", "evening"] as Session[]).map((s) => (
            <Button key={s} variant={s === session ? "default" : "outline"} onClick={() => setSession(s)}>
              {s === "morning" ? <Sun /> : <Moon />}
              {t(s === "morning" ? "morningTiffins" : "nightTiffins")}
            </Button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={session}
            initial={reduced ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <div className="tiffin-menu-heading">
              <div>
                <span className="eyebrow">
                  <Clock size={15} />
                  {session === "morning" ? "6 AM – 11 AM" : "4 PM – 9 PM"}
                </span>
              </div>
              <VegBadge />
            </div>

            <div style={gridStyle}>
              {items.map((item, index) => (
                <FoodCard key={`${session}-${item.name}`} item={item} index={index} reduced={reduced} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>
      <NextPage to="/timings" label="timings" />
    </Shell>
  );
}

export function TimingsPage() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();

  return (
    <Shell>
      <section className="chapter-page page-width">
        <AnimatedTitle text={t("timings")} className="chapter-title" />
        <div className="session-grid">
          {(["morning", "evening"] as Session[]).map((s, i) => (
            <Reveal key={s} className={`session-panel ${s}`}>
              <motion.div
                className="session-emblem"
                animate={reduced ? {} : {
                  rotate: s === "morning" ? [0, 180] : [-12, 12, -12],
                }}
                transition={{
                  duration: s === "morning" ? 35 : 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {i === 0 ? <Sun size={75} /> : <Moon size={75} />}
              </motion.div>
              <p className="eyebrow">{t(i === 0 ? "morningTiffins" : "nightTiffins")}</p>
              <h2 className="display">{restaurant.hours[s].label}</h2>
            </Reveal>
          ))}
        </div>
      </section>
      <NextPage to="/location" label="location" />
    </Shell>
  );
}

export function LocationPage() {
  const { t } = useTranslation();

  return (
    <Shell>
      <section className="chapter-page page-width">
        <AnimatedTitle text={t("location")} className="chapter-title" />

        <Reveal className="location-focus">
          <div>
            <span className="eyebrow"><MapPin size={15} /> Find Our Restaurant</span>
            <h2 className="display">Ballepally.<br />Khammam.</h2>
            <p className="body-copy mt-6">{t("address")}</p>
          </div>

          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", gap: "14px", padding: "24px",
            borderRadius: "24px", background: "#fff2dc",
            border: "1px solid rgba(67,41,31,0.12)",
            textAlign: "center", width: "100%", maxWidth: "340px",
            margin: "20px auto",
          }}>
            <QrCode size={28} color="#A92127" />
            <h3 style={{ margin: 0, color: "#43291f", fontSize: "20px" }}>Scan to Find Us</h3>
            <img
              src="/location.jpg"
              alt="Google Maps location QR code for Kavithafoodzone"
              style={{
                display: "block", width: "100%", maxWidth: "250px",
                aspectRatio: "1 / 1", objectFit: "contain",
                background: "#ffffff", padding: "10px", borderRadius: "16px",
              }}
            />
            <p style={{ margin: 0, color: "#806d60", fontSize: "13px" }}>
              Scan this QR code with your phone to open our Google Maps location.
            </p>
          </div>
          <MapPanel />
        </Reveal>
      </section>
      <NextPage to="/contact" label="contact" />
    </Shell>
  );
}

export function ContactPage() {
  const { t } = useTranslation();

  return (
    <Shell>
      <section className="chapter-page page-width">
        <AnimatedTitle text={t("contact")} className="chapter-title" />
        <Reveal className="contact-focus">
          <Phone size={45} />
          <h2 className="display">{t("contactPending")}</h2>
          <p className="body-copy">{t("contactBrief")}</p>
        </Reveal>
      </section>
      <NextPage to="/future-services" label="future" />
    </Shell>
  );
}

export function FutureServicesPage() {
  const { t } = useTranslation();
  const icons = [Truck, MessageSquare, Phone];

  return (
    <Shell>
      <section className="chapter-page page-width">
        <AnimatedTitle text={t("future")} className="chapter-title" />
        <div className="future-list">
          {restaurant.comingSoon.map((service, i) => {
            const Icon = icons[i] || Leaf;
            return (
              <Reveal key={service} className="future-line">
                <Icon size={30} />
                <h2 className="display">{t(["delivery", "whatsapp", "call"][i] || "coming")}</h2>
                <span>{t("coming")}</span>
              </Reveal>
            );
          })}
        </div>
      </section>
      <NextPage to="/reviews" label="reviews" />
    </Shell>
  );
}

export function ReviewsPage() {
  const { t } = useTranslation();

  const [activeTab, setActiveTab] = useState<ReviewTab>("google");
  const [name, setName] = useState("");
  const [topic, setTopic] = useState<ReviewTopic>("Hotel");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [approvedReviews, setApprovedReviews] = useState<ApprovedReview[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [reviewsError, setReviewsError] = useState("");

  // Load approved reviews from MongoDB when the Website Reviews tab opens.
  useEffect(() => {
    if (activeTab !== "website") return;

    let cancelled = false;

    async function loadReviews() {
      setLoadingReviews(true);
      setReviewsError("");

      try {
        const response = await fetch(REVIEWS_API_URL);

        if (!response.ok) {
          throw new Error("Unable to load customer reviews.");
        }

        const data = await response.json();

        if (!cancelled) {
          setApprovedReviews(data.reviews || []);
        }
      } catch (error) {
        if (!cancelled) {
          setReviewsError(
            error instanceof Error
              ? error.message
              : "Unable to connect to the reviews server."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingReviews(false);
        }
      }
    }

    loadReviews();

    return () => {
      cancelled = true;
    };
  }, [activeTab]);

  // Submit a review to the Express API and MongoDB.
  async function handleReviewSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(REVIEWS_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          topic,
          rating,
          message: message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Your review could not be submitted.");
      }

      setSubmitted(true);
      setName("");
      setTopic("Hotel");
      setRating(5);
      setMessage("");
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Shell>
      <section className="chapter-page page-width">
        <AnimatedTitle text={t("reviews")} className="chapter-title" />

        <p className="body-copy mt-4">
          Your feedback helps Kavithafoodzone improve.
        </p>

        <div className="filter-row mt-8">
          <Button
            variant={activeTab === "google" ? "default" : "outline"}
            onClick={() => {
              setActiveTab("google");
              setSubmitted(false);
              setSubmitError("");
            }}
          >
            <Star size={17} /> Google Reviews
          </Button>

          <Button
            variant={activeTab === "website" ? "default" : "outline"}
            onClick={() => {
              setActiveTab("website");
              setSubmitted(false);
              setSubmitError("");
            }}
          >
            <MessageSquare size={17} /> Website Reviews
          </Button>
        </div>

        {activeTab === "google" && (
          <Reveal className="ratings-focus">
            <Star size={42} color="#E5A820" />
            <h2 className="display">Google Reviews</h2>
            <p className="body-copy">
              Read feedback from our customers on Google or share your own experience.
            </p>

            <div style={{
              display: "flex", flexWrap: "wrap", gap: "14px",
              justifyContent: "center", marginTop: "24px",
            }}>
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={primaryButtonStyle}
              >
                <ExternalLink size={17} /> Read Google Reviews
              </a>

              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...primaryButtonStyle,
                  background: "#F4B52B",
                  color: "#43291f",
                }}
              >
                <Star size={17} /> Write a Google Review
              </a>
            </div>
          </Reveal>
        )}

        {activeTab === "website" && (
          <Reveal>
            <div style={{
              maxWidth: "750px",
              margin: "32px auto 0",
              padding: "28px",
              borderRadius: "24px",
              background: "#FFF2DC",
              border: "1px solid rgba(67,41,31,0.12)",
              color: "#43291f",
            }}>
              <h2 style={{ fontSize: "25px", margin: "0 0 8px" }}>
                Customer Website Reviews
              </h2>

              <p style={{ color: "#806d60", marginBottom: "20px" }}>
                Read feedback shared by our customers.
              </p>

              {loadingReviews && (
                <p style={{ color: "#806d60" }}>Loading customer reviews...</p>
              )}

              {reviewsError && (
                <p role="alert" style={{ color: "#A92127" }}>
                  {reviewsError}
                </p>
              )}

              {!loadingReviews && !reviewsError && approvedReviews.length === 0 && (
                <p style={{ color: "#806d60" }}>
                  No website reviews yet. Be the first to share your experience.
                </p>
              )}

              {approvedReviews.length > 0 && (
                <div style={{
                  display: "grid",
                  gap: "14px",
                  marginTop: "18px",
                  marginBottom: "28px",
                }}>
                  {approvedReviews.map((review) => (
                    <article
                      key={review._id}
                      style={{
                        background: "#ffffff",
                        padding: "18px",
                        borderRadius: "16px",
                        border: "1px solid rgba(67,41,31,0.10)",
                      }}
                    >
                      <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: "8px",
                      }}>
                        <strong>{review.name}</strong>
                        <span style={{ color: "#806d60", fontSize: "12px" }}>
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <div
                        aria-label={`${review.rating} out of 5 stars`}
                        style={{ display: "flex", gap: "3px", marginTop: "8px" }}
                      >
                        {[1, 2, 3, 4, 5].map((value) => (
                          <Star
                            key={value}
                            size={16}
                            fill={value <= review.rating ? "#E5A820" : "transparent"}
                            color={value <= review.rating ? "#E5A820" : "#A99A89"}
                          />
                        ))}
                      </div>

                      <p style={{
                        margin: "10px 0",
                        lineHeight: 1.6,
                        overflowWrap: "anywhere",
                      }}>
                        {review.message}
                      </p>

                      <span style={{
                        fontSize: "12px",
                        color: "#806d60",
                      }}>
                        Reviewing: {review.topic}
                      </span>
                    </article>
                  ))}
                </div>
              )}

              <div style={{
                borderTop: "1px solid rgba(67,41,31,0.15)",
                paddingTop: "24px",
              }}>
                {submitted ? (
                  <div style={{ textAlign: "center", padding: "20px 0" }}>
                    <Star size={42} color="#43834A" />
                    <h2 style={{ fontSize: "25px", margin: "15px 0 8px" }}>
                      Thank You for Your Feedback!
                    </h2>
                    <p>
                      Thank you for sharing your feedback with Kavithafoodzone!
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      style={{ ...primaryButtonStyle, marginTop: "15px" }}
                    >
                      Write Another Review
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 style={{ fontSize: "25px", margin: "0 0 8px" }}>
                      Share Your Experience
                    </h2>
                    <p style={{ color: "#806d60", marginBottom: "24px" }}>
                      Tell us what you think about our hotel or website.
                    </p>

                    {submitError && (
                      <p
                        role="alert"
                        style={{
                          color: "#A92127",
                          background: "#ffffff",
                          borderRadius: "10px",
                          padding: "12px",
                          marginBottom: "16px",
                        }}
                      >
                        {submitError}
                      </p>
                    )}

                    <form onSubmit={handleReviewSubmit} style={{
                      display: "flex", flexDirection: "column", gap: "17px",
                    }}>
                      <label style={{ fontWeight: 650 }}>
                        Your Name
                        <input
                          type="text"
                          required
                          minLength={1}
                          maxLength={60}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your name"
                          style={{ ...inputStyle, marginTop: "8px" }}
                        />
                      </label>

                      <label style={{ fontWeight: 650 }}>
                        What are you reviewing?
                        <select
                          value={topic}
                          onChange={(e) => setTopic(e.target.value as ReviewTopic)}
                          style={{ ...inputStyle, marginTop: "8px" }}
                        >
                          <option value="Hotel">Hotel / Food / Service</option>
                          <option value="Website">Website Experience</option>
                          <option value="Both">Both Website and Hotel</option>
                        </select>
                      </label>

                      <div>
                        <label style={{ fontWeight: 650 }}>Your Rating</label>
                        <div style={{
                          display: "flex", gap: "8px", marginTop: "10px",
                        }}>
                          {[1, 2, 3, 4, 5].map((value) => (
                            <button
                              key={value}
                              type="button"
                              aria-label={`${value} star rating`}
                              aria-pressed={rating === value}
                              onClick={() => setRating(value)}
                              style={{
                                border: "none", background: "transparent",
                                cursor: "pointer", padding: "3px",
                              }}
                            >
                              <Star
                                size={30}
                                fill={value <= rating ? "#E5A820" : "transparent"}
                                color={value <= rating ? "#E5A820" : "#A99A89"}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <label style={{ fontWeight: 650 }}>
                        Your Review
                        <textarea
                          required
                          minLength={5}
                          maxLength={1000}
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Write about your experience..."
                          style={{
                            ...inputStyle,
                            marginTop: "8px",
                            resize: "vertical",
                            fontFamily: "inherit",
                          }}
                        />
                      </label>

                      <button
                        type="submit"
                        disabled={submitting}
                        style={{
                          ...primaryButtonStyle,
                          opacity: submitting ? 0.65 : 1,
                          cursor: submitting ? "not-allowed" : "pointer",
                        }}
                      >
                        <Send size={17} />
                        {submitting ? "Submitting..." : "Submit Review"}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        )}
      </section>
      <NextPage to="/about" label="about" />
    </Shell>
  );
}

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <Shell>
      <ScrollScene>
        <div className="eyebrow">{t("about")}</div>
        <AnimatedTitle text={t("aboutTitle")} className="chapter-hero-title" />
        <p className="chapter-copy">{t("aboutBrief")}</p>
        <div className="about-values">
          {["tasteWord", "quantity", "tradition"].map((k) => (
            <span key={k}>{t(k)}</span>
          ))}
        </div>
      </ScrollScene>
      <RocketReturn />
    </Shell>
  );
}

export function GalleryPage() {
  const reduced = useReducedMotion();

  const galleryImages: FoodItem[] = [
    ...menuItems.morning,
    ...menuItems.evening.filter((item) => item.name === "Chapati"),
  ];

  return (
    <Shell>
      <section className="chapter-page page-width">
        <AnimatedTitle text="Food Gallery" className="chapter-title" />
        <p className="body-copy mt-4">
          A look at our vegetarian food and tiffin varieties.
        </p>
        <div style={gridStyle}>
          {galleryImages.map((item, index) => (
            <FoodCard
              key={`gallery-${item.name}`}
              item={item}
              index={index}
              reduced={reduced}
            />
          ))}
        </div>
      </section>
      <RocketReturn />
    </Shell>
  );
}
