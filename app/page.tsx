"use client";

import { useEffect, useMemo, useState } from "react";
import { activities, allResources, bonusResources, categories, type LibraryResource } from "./resources";

type ViewMode = "todos" | "atividades" | "bonus" | "favoritos";

const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");

function StarIcon({ filled = false }: { filled?: boolean }) {
  return <span aria-hidden="true">{filled ? "★" : "☆"}</span>;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<ViewMode>("todos");
  const [category, setCategory] = useState("todos");
  const [age, setAge] = useState("todas");
  const [level, setLevel] = useState("todos");
  const [selected, setSelected] = useState<LibraryResource | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [limit, setLimit] = useState(24);

  useEffect(() => {
    const stored = window.localStorage.getItem("kit-cognitivo-favoritos");
    if (stored) setFavorites(JSON.parse(stored));
  }, []);

  useEffect(() => {
    window.localStorage.setItem("kit-cognitivo-favoritos", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => setLimit(24), [query, view, category, age, level]);

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    return allResources.filter((resource) => {
      if (view === "atividades" && resource.kind !== "atividade") return false;
      if (view === "bonus" && resource.kind !== "bonus") return false;
      if (view === "favoritos" && !favorites.includes(resource.id)) return false;
      if (category !== "todos" && resource.categoryId !== category) return false;
      if (age !== "todas" && resource.age !== age) return false;
      if (level !== "todos" && resource.level !== level) return false;
      if (!needle) return true;
      const haystack = normalize([
        resource.title,
        resource.category,
        resource.application,
        resource.age,
        resource.level,
        ...resource.tags,
      ].join(" "));
      return haystack.includes(needle);
    });
  }, [query, view, category, age, level, favorites]);

  function toggleFavorite(id: string) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function printResource(resource: LibraryResource) {
    setSelected(resource);
    window.setTimeout(() => window.print(), 180);
  }

  function clearFilters() {
    setQuery("");
    setCategory("todos");
    setAge("todas");
    setLevel("todos");
    setView("todos");
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Página inicial">
          <span className="brand-mark"><span>✦</span><span>●</span><span>✿</span></span>
          <span><strong>Kit Estimulação</strong><small>Cognitiva</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <button className={view === "atividades" ? "active" : ""} onClick={() => setView("atividades")}>Atividades</button>
          <button className={view === "bonus" ? "active" : ""} onClick={() => setView("bonus")}>Recursos e bônus</button>
          <button className={view === "favoritos" ? "active" : ""} onClick={() => setView("favoritos")}><StarIcon filled /> Favoritos</button>
        </nav>
        <button className="mobile-filter-button" onClick={() => setFiltersOpen(true)} aria-label="Abrir filtros">☰</button>
      </header>

      <div className="content-frame" id="top">
        <aside className={`sidebar ${filtersOpen ? "open" : ""}`} aria-label="Filtros da biblioteca">
          <div className="sidebar-head">
            <div><span className="eyebrow">Navegue por</span><h2>Habilidades</h2></div>
            <button className="close-sidebar" onClick={() => setFiltersOpen(false)} aria-label="Fechar filtros">×</button>
          </div>
          <button className={`category-button ${category === "todos" ? "active" : ""}`} onClick={() => { setCategory("todos"); setFiltersOpen(false); }}>
            <span className="category-icon all">✦</span><span>Todos os recursos<small>{allResources.length} itens</small></span>
          </button>
          <div className="category-list">
            {categories.map((item) => (
              <button key={item.id} className={`category-button ${category === item.id ? "active" : ""}`} onClick={() => { setCategory(item.id); setView("atividades"); setFiltersOpen(false); }}>
                <span className="category-icon" style={{ background: `${item.color}18`, color: item.color, borderColor: `${item.color}45` }}>{item.icon}</span>
                <span>{item.name}<small>Atividades {item.range}</small></span>
              </button>
            ))}
          </div>
          <div className="sidebar-note">
            <span>💡</span><p><strong>Dica de busca</strong>Digite a aplicação desejada: “esperar”, “seguir comandos”, “memória visual” ou “resolver problemas”.</p>
          </div>
        </aside>

        {filtersOpen && <button className="sidebar-backdrop" onClick={() => setFiltersOpen(false)} aria-label="Fechar filtros" />}

        <section className="main-content">
          <section className="hero">
            <div className="hero-copy">
              <span className="hero-kicker">Biblioteca visual para profissionais</span>
              <h1>Encontre a atividade certa <em>em segundos</em></h1>
              <p>Busque por aplicação, habilidade, idade ou nível. Abra a página e imprima ou salve em PDF quando precisar.</p>
            </div>
            <div className="hero-art" aria-hidden="true">
              <span className="art-star">★</span><span className="art-search">⌕</span><span className="art-pencil">✎</span>
            </div>
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex.: esperar a vez, atenção sustentada, memória visual…" aria-label="Buscar por atividade ou aplicação" />
              {query && <button onClick={() => setQuery("")} aria-label="Limpar busca">×</button>}
            </label>
            <div className="quick-chips" aria-label="Buscas rápidas">
              <span>Aplicações rápidas:</span>
              {["manter o foco", "seguir comandos", "memória visual", "planejamento", "autorregulação"].map((chip) => (
                <button key={chip} onClick={() => setQuery(chip)}>{chip}</button>
              ))}
            </div>
          </section>

          <section className="stats" aria-label="Resumo da biblioteca">
            <article><span className="stat-icon teal">▦</span><strong>{activities.length}</strong><small>atividades reais</small></article>
            <article><span className="stat-icon yellow">◈</span><strong>{categories.length}</strong><small>habilidades cognitivas</small></article>
            <article><span className="stat-icon coral">🎁</span><strong>{bonusResources.length}</strong><small>páginas de bônus</small></article>
          </section>

          <section className="library-section" id="biblioteca">
            <div className="section-toolbar">
              <div>
                <span className="eyebrow">Sua seleção</span>
                <h2>{category === "todos" ? (view === "bonus" ? "Recursos e bônus" : view === "favoritos" ? "Meus favoritos" : "Biblioteca completa") : categories.find((item) => item.id === category)?.name}</h2>
                <p>{filtered.length} {filtered.length === 1 ? "item encontrado" : "itens encontrados"}</p>
              </div>
              <button className="filter-trigger" onClick={() => setFiltersOpen(true)}>☷ Categorias</button>
            </div>

            <div className="view-tabs" role="tablist" aria-label="Tipo de recurso">
              {([
                ["todos", "Todos"], ["atividades", "Atividades"], ["bonus", "Bônus"], ["favoritos", `Favoritos (${favorites.length})`],
              ] as [ViewMode, string][]).map(([key, label]) => (
                <button key={key} role="tab" aria-selected={view === key} className={view === key ? "active" : ""} onClick={() => setView(key)}>{label}</button>
              ))}
            </div>

            <div className="advanced-filters">
              <label>Idade<select value={age} onChange={(event) => setAge(event.target.value)}><option value="todas">Todas</option><option>2 a 6 anos</option><option>3 a 5 anos</option><option>3 a 6 anos</option><option>4 a 6 anos</option><option>5 a 6 anos</option><option>Uso profissional</option></select></label>
              <label>Nível<select value={level} onChange={(event) => setLevel(event.target.value)}><option value="todos">Todos</option><option>Fácil</option><option>Intermediário</option><option>Desafiador</option><option>Material de apoio</option></select></label>
              {(query || category !== "todos" || age !== "todas" || level !== "todos" || view !== "todos") && <button className="clear-button" onClick={clearFilters}>Limpar filtros</button>}
            </div>

            {filtered.length ? (
              <div className="resource-grid">
                {filtered.slice(0, limit).map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} favorite={favorites.includes(resource.id)} onFavorite={() => toggleFavorite(resource.id)} onOpen={() => setSelected(resource)} />
                ))}
              </div>
            ) : (
              <div className="empty-state"><span>⌕</span><h3>Nenhum item encontrado</h3><p>Tente outra aplicação ou remova um dos filtros.</p><button onClick={clearFilters}>Ver biblioteca completa</button></div>
            )}

            {filtered.length > limit && <button className="load-more" onClick={() => setLimit((current) => current + 24)}>Mostrar mais atividades <span>↓</span></button>}
          </section>
        </section>
      </div>

      <footer><div className="footer-brand"><span>★</span><strong>Kit Estimulação Cognitiva</strong></div><p>Material profissional complementar. Não realiza diagnóstico nem substitui avaliação clínica.</p><a href="#top">Voltar ao topo ↑</a></footer>

      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <section className="resource-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Fechar visualização">×</button>
            <div className="modal-preview"><img src={selected.image} alt={`Página imprimível: ${selected.title}`} /></div>
            <div className="modal-details">
              <span className={`kind-label ${selected.kind}`}>{selected.kind === "atividade" ? `Atividade ${String(selected.number).padStart(2, "0")}` : selected.category}</span>
              <h2 id="modal-title">{selected.title}</h2>
              <p className="modal-category">{selected.category}</p>
              <div className="detail-block"><span>Aplicação</span><p>{selected.application}</p></div>
              <div className="detail-pills"><span>{selected.age}</span><span>{selected.level}</span></div>
              <div className="modal-actions">
                <button className="primary-action" onClick={() => printResource(selected)}>🖨 Imprimir / Salvar em PDF</button>
                <button className="secondary-action" onClick={() => toggleFavorite(selected.id)}><StarIcon filled={favorites.includes(selected.id)} /> {favorites.includes(selected.id) ? "Remover dos favoritos" : "Salvar nos favoritos"}</button>
              </div>
              <small className="print-help">Na janela de impressão, selecione “Salvar como PDF” para criar o arquivo individual.</small>
            </div>
          </section>
        </div>
      )}

      {selected && <div className="print-sheet"><img src={selected.image} alt={selected.title} /></div>}
    </main>
  );
}

function ResourceCard({ resource, favorite, onFavorite, onOpen }: { resource: LibraryResource; favorite: boolean; onFavorite: () => void; onOpen: () => void }) {
  const category = categories.find((item) => item.id === resource.categoryId);
  return (
    <article className="resource-card">
      <div className="thumbnail-wrap" onClick={onOpen}>
        <img src={resource.image} alt={`Miniatura de ${resource.title}`} loading="lazy" />
        <span className={`card-kind ${resource.kind}`}>{resource.kind === "atividade" ? `Atividade ${String(resource.number).padStart(2, "0")}` : resource.category}</span>
        <button className={`favorite-button ${favorite ? "active" : ""}`} onClick={(event) => { event.stopPropagation(); onFavorite(); }} aria-label={favorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}><StarIcon filled={favorite} /></button>
        <span className="preview-hint">⌕ Visualizar</span>
      </div>
      <div className="card-content">
        <div className="category-line"><span style={{ background: category?.color ?? "#F39C34" }} />{resource.category}</div>
        <h3>{resource.title}</h3>
        <p>{resource.application}</p>
        <div className="card-meta"><span>{resource.age}</span><span>{resource.level}</span></div>
        <button className="open-button" onClick={onOpen}>Ver e imprimir <span>→</span></button>
      </div>
    </article>
  );
}

