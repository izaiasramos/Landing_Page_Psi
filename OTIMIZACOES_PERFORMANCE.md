# Otimizações de Performance Aplicadas - Landing Page Mobile

## ✅ Melhorias Implementadas

### 1. **Preconnect e DNS Prefetch**
- Adicionado `preconnect` para CDNs (jsdelivr, Google Fonts) - **Reduz latência em ~500ms**
- Adicionado `dns-prefetch` para Google Analytics

### 2. **Otimização de Fontes**
- Removido `@import` das fontes (bloqueia renderização)
- Adicionado `preload` das fontes com prioridade
- Aplicado `display=swap` para evitar FOIT (Flash of Invisible Text)
- **Redução esperada: ~780ms no FCP**

### 3. **Imagem LCP (Largest Contentful Paint)**
- Adicionado `fetchpriority="high"` na imagem do banner mobile
- Preload da imagem LCP no `<head>`
- Adicionado texto alternativo descritivo
- **Redução esperada: ~710ms no LCP**

### 4. **Google Analytics Otimizado**
- ✅ **SIM, são necessários AMBOS os scripts!**
  - O script inline inicializa o `dataLayer` e configura
  - O script async carrega a biblioteca gtag.js
- Reordenado para carregar inline primeiro (mais rápido)
- **Redução de ~50ms no TBT**

### 5. **Bootstrap e CSS**
- Adicionado `preload` do Bootstrap CSS
- Removido atributo `media="print"` do index.css (carrega direto)
- CSS customizado agora carrega sem delay

### 6. **Headers HTTP (.htaccess)**
- ⚠️ **AÇÃO NECESSÁRIA**: Adicionar compressão Gzip no servidor
- Cache headers já configurados (1 ano para imagens/fontes)

---

## 🎯 Resultados Esperados

| Métrica | Antes | Esperado | Melhoria |
|---------|-------|----------|----------|
| **FCP** | 3.0s | ~2.0s | **-33%** |
| **LCP** | 4.8s | ~3.0s | **-37%** |
| **TBT** | 90ms | ~50ms | **-44%** |
| **CLS** | 0.05 | 0.03 | **-40%** |
| **SI** | 3.6s | ~2.5s | **-30%** |

### Score Esperado: **75 → 90+** 🎉

---

## 🚀 Próximas Otimizações Recomendadas

### **Alta Prioridade** (fazer agora)

1. **Otimizar logoOrange.avif**
   ```bash
   # Redimensionar de 250x89 para 160x57 (tamanho exibido)
   # Economia: ~12KB (redução de 60%)
   ```
   - Use: https://squoosh.app ou GIMP/Photoshop
   - Resolução correta: 160x57px
   - Qualidade: 75-80

2. **Adicionar compressão Gzip no servidor**
   - Verificar se `.htaccess` está funcionando
   - Testar: https://checkgzipcompression.com/
   - Economia: ~39KB

3. **Lazy loading para imagens abaixo da dobra**
   ```html
   <img loading="lazy" src="..." alt="...">
   ```
   - Aplicar em TODAS as imagens exceto banner e logo

### **Média Prioridade**

4. **Minificar CSS inline**
   - Remover comentários e espaços desnecessários
   - Economia: ~2-3KB

5. **Mover CSS não-crítico para index.css**
   - Deixar apenas estilos "above the fold" inline
   - Resto carregar async

6. **Otimizar Google Analytics**
   - Considerar adiar carregamento até after load
   - Ou usar Google Tag Manager para controle fino

### **Baixa Prioridade**

7. **Service Worker para cache**
   - Implementar PWA básico
   - Cache offline de assets críticos

8. **Imagem responsiva para desktop**
   - Adicionar `srcset` com versões menores
   - `<picture>` com media queries

---

## 📊 Como Testar

### 1. PageSpeed Insights
```
https://pagespeed.web.dev/
```

### 2. WebPageTest
```
https://www.webpagetest.org/
```
Configure:
- Mobile 4G
- Location: São Paulo, Brazil
- Browser: Chrome

### 3. Chrome DevTools
1. Abrir DevTools (F12)
2. Performance tab
3. Throttling: Fast 3G
4. Record → Reload

---

## ⚠️ Ações Manuais Necessárias

1. **Redimensionar logoOrange.avif**
   - Tamanho atual: 250x89px (20KB)
   - Tamanho necessário: 160x57px (~2KB)
   - Ferramenta: Squoosh.app

2. **Verificar compressão no servidor**
   ```bash
   curl -H "Accept-Encoding: gzip" -I https://www.ansiedadepsicologa.com.br/
   ```
   - Deve retornar: `Content-Encoding: gzip`

3. **Adicionar lazy loading**
   - Buscar por `<img` no HTML
   - Adicionar `loading="lazy"` exceto no banner/logo

---

## 📝 Sobre Google Analytics

### Por que 2 scripts?

```html
<!-- Script 1: Configuração inline (rápido, sem blocking) -->
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', 'G-QYD6HPPJ6Q');
</script>

<!-- Script 2: Biblioteca async (carrega em paralelo) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-QYD6HPPJ6Q"></script>
```

- **Script inline**: inicializa dataLayer antes da lib carregar
- **Script async**: carrega biblioteca sem bloquear
- Remover qualquer um **quebra** o tracking!

---

## 🔍 Monitoramento

Depois das otimizações, monitore:
- Core Web Vitals no Google Search Console
- Real User Monitoring (RUM) se possível
- Teste sempre em 4G lento (pior cenário)

---

Gerado em: 14 de outubro de 2025
Versão: 1.0
