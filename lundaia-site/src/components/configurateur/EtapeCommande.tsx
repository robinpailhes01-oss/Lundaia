"use client";

import { type FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { getCouleur, getFormat } from "@/lib/data";
import { useConfigurateurStore } from "@/lib/store";
import { fadeUp, staggerParent } from "@/lib/motion";
import BandanaPreview from "./BandanaPreview";

const PAYS = ["France", "Belgique", "Suisse", "Luxembourg", "Canada"] as const;

const GIFT_WRAP_PRICE = 3;

export default function EtapeCommande() {
  const format = useConfigurateurStore((s) => s.format);
  const couleurId = useConfigurateurStore((s) => s.couleurId);
  const charmsIds = useConfigurateurStore((s) => s.charmsIds);
  const getPrix = useConfigurateurStore((s) => s.getPrix);

  const couleur = couleurId ? getCouleur(couleurId) : undefined;
  const formatData = getFormat(format);

  const basePrix = getPrix();

  const [form, setForm] = useState({
    prenom: "",
    nom: "",
    email: "",
    telephone: "",
    adresse: "",
    codePostal: "",
    ville: "",
    pays: "France",
  });
  const [giftWrap, setGiftWrap] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const total = basePrix + (giftWrap ? GIFT_WRAP_PRICE : 0);

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    // Intégration Stripe à brancher dans une session ultérieure.
  }

  return (
    <motion.section
      variants={staggerParent}
      initial="hidden"
      animate="visible"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* ============= GAUCHE — Formulaire ============= */}
        <motion.form
          variants={staggerParent}
          onSubmit={handleSubmit}
          className="flex flex-col"
        >
          <motion.h2
            variants={fadeUp}
            className="font-display italic text-charcoal"
            style={{
              fontSize: "clamp(26px, 3.2vw, 32px)",
              fontWeight: 300,
              lineHeight: 1.15,
            }}
          >
            Tes informations
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="grid grid-cols-2 gap-4"
            style={{ marginTop: 32 }}
          >
            <Field
              label="Prénom"
              required
              value={form.prenom}
              onChange={update("prenom")}
            />
            <Field
              label="Nom"
              required
              value={form.nom}
              onChange={update("nom")}
            />
          </motion.div>

          <motion.div variants={fadeUp} style={{ marginTop: 16 }}>
            <Field
              label="Email"
              type="email"
              required
              value={form.email}
              onChange={update("email")}
            />
          </motion.div>

          <motion.div variants={fadeUp} style={{ marginTop: 16 }}>
            <Field
              label="Téléphone"
              type="tel"
              value={form.telephone}
              onChange={update("telephone")}
            />
          </motion.div>

          <motion.div variants={fadeUp} style={{ marginTop: 16 }}>
            <Field
              label="Adresse"
              required
              value={form.adresse}
              onChange={update("adresse")}
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="grid grid-cols-2 gap-4"
            style={{ marginTop: 16 }}
          >
            <Field
              label="Code postal"
              required
              value={form.codePostal}
              onChange={update("codePostal")}
            />
            <Field
              label="Ville"
              required
              value={form.ville}
              onChange={update("ville")}
            />
          </motion.div>

          <motion.div variants={fadeUp} style={{ marginTop: 16 }}>
            <FieldLabel>Pays *</FieldLabel>
            <select
              required
              value={form.pays}
              onChange={update("pays")}
              className="configurator-input font-body font-light"
              style={{ appearance: "none" }}
            >
              {PAYS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Gift wrap */}
          <motion.label
            variants={fadeUp}
            className="flex items-center gap-3 cursor-pointer"
            style={{
              marginTop: 24,
              fontFamily: "var(--font-body)",
              fontWeight: 300,
              fontSize: 14,
              color: "#2C2420",
            }}
          >
            <input
              type="checkbox"
              checked={giftWrap}
              onChange={(e) => setGiftWrap(e.target.checked)}
              style={{
                accentColor: "#C26348",
                width: 16,
                height: 16,
                cursor: "pointer",
              }}
            />
            Emballage cadeau <span style={{ color: "#9B8070" }}>(+3€)</span>
          </motion.label>

          {/* Paiement */}
          <motion.div variants={fadeUp} style={{ marginTop: 40 }}>
            <p
              className="font-label uppercase"
              style={{
                color: "#9B8070",
                fontSize: 11,
                letterSpacing: "0.25em",
                fontWeight: 500,
              }}
            >
              Paiement sécurisé
            </p>
            <div
              className="text-center"
              style={{
                marginTop: 12,
                padding: 20,
                border: "0.5px solid #DDD0B8",
                borderRadius: 8,
                background: "#FBF8F3",
              }}
            >
              <p
                className="font-body font-light"
                style={{ color: "#9B8070", fontSize: 14 }}
              >
                Intégration Stripe
              </p>
              <p
                className="font-label uppercase"
                style={{
                  color: "#9B8070",
                  fontSize: 10,
                  letterSpacing: "0.2em",
                  marginTop: 8,
                }}
              >
                Paiement 100% sécurisé — CB, Apple Pay, Google Pay
              </p>
            </div>
          </motion.div>

          <motion.button
            variants={fadeUp}
            type="submit"
            className="btn-primary"
            style={{
              width: "100%",
              padding: "18px 24px",
              marginTop: 32,
              fontSize: 13,
              letterSpacing: "0.18em",
            }}
          >
            Créer mon bandana →
          </motion.button>

          {submitted && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-body font-light text-center"
              style={{
                color: "#C26348",
                fontSize: 13,
                marginTop: 12,
              }}
            >
              Merci — ta commande a été enregistrée. On te recontacte dans
              quelques heures.
            </motion.p>
          )}
        </motion.form>

        {/* ============= DROITE — Résumé commande ============= */}
        <div>
          <motion.aside
            variants={fadeUp}
            className="sticky top-24"
            style={{
              background: "#FBF8F3",
              border: "0.5px solid #DDD0B8",
              borderRadius: 16,
              padding: 24,
            }}
          >
            <div className="flex justify-center">
              <BandanaPreview
                couleurId={couleurId}
                charmsIds={charmsIds}
                size={140}
                showAffirmation={false}
              />
            </div>

            <hr className="divider-luxury" style={{ margin: "20px auto" }} />

            <ul className="flex flex-col gap-3">
              <SummaryRow
                label="Format"
                value={formatData?.court ?? "—"}
              />
              <SummaryRow
                label="Couleur"
                value={couleur ? couleur.nom : "—"}
              />
              <SummaryRow
                label="Charms"
                value={`${charmsIds.length} charm${charmsIds.length > 1 ? "s" : ""}`}
              />
              {giftWrap && (
                <SummaryRow
                  label="Emballage cadeau"
                  value="+3€"
                  accent
                />
              )}
            </ul>

            <hr className="divider-luxury" style={{ margin: "20px auto" }} />

            <div className="flex items-end justify-between gap-4">
              <span
                className="font-label uppercase"
                style={{
                  color: "#9B8070",
                  fontSize: 11,
                  letterSpacing: "0.25em",
                  fontWeight: 500,
                }}
              >
                Total
              </span>
              <p
                className="font-display"
                style={{
                  color: "#2C2420",
                  fontSize: 40,
                  lineHeight: 1,
                  fontWeight: 400,
                }}
              >
                {total}€
              </p>
            </div>

            <p
              className="font-body font-light"
              style={{
                color: "#9B8070",
                fontSize: 12,
                marginTop: 16,
              }}
            >
              Livraison offerte en France
            </p>
            <p
              className="font-body font-light"
              style={{
                color: "#9B8070",
                fontSize: 12,
                marginTop: 4,
              }}
            >
              Fabriqué à la main sous 5-7 jours
            </p>
          </motion.aside>
        </div>
      </div>

      <style>{`
        .configurator-input {
          display: block;
          width: 100%;
          padding: 12px 16px;
          background: #FBF8F3;
          color: #2C2420;
          font-family: var(--font-body);
          font-weight: 300;
          font-size: 14px;
          border: 0.5px solid #DDD0B8;
          border-radius: 2px;
          outline: none;
          transition: border-color 0.25s ease;
        }
        .configurator-input:focus {
          border-color: #C26348;
        }
        .configurator-input::placeholder {
          color: #9B807080;
        }
      `}</style>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label
      className="font-label uppercase"
      style={{
        display: "block",
        color: "#9B8070",
        fontSize: 10,
        letterSpacing: "0.2em",
        fontWeight: 500,
        marginBottom: 6,
      }}
    >
      {children}
    </label>
  );
}

function Field({
  label,
  required,
  type = "text",
  value,
  onChange,
}: {
  label: string;
  required?: boolean;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <FieldLabel>
        {label}
        {required ? " *" : ""}
      </FieldLabel>
      <input
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="configurator-input"
      />
    </div>
  );
}

function SummaryRow({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <li className="flex items-center justify-between">
      <span
        className="font-body font-light"
        style={{
          color: "#9B8070",
          fontSize: 14,
        }}
      >
        {label}
      </span>
      <span
        className="font-body"
        style={{
          color: accent ? "#C26348" : "#2C2420",
          fontSize: 14,
          fontWeight: accent ? 500 : 400,
        }}
      >
        {value}
      </span>
    </li>
  );
}
