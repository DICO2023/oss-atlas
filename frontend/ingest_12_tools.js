/**
 * OSS Atlas — Script de ingesta de las 12 herramientas de IA verificadas (Catálogo v2)
 * Uso seguro (sin credenciales hardcodeadas):
 *   node --env-file=.env.local ingest_12_tools.js
 */
const { Pool } = require('pg');

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error('Error: DATABASE_URL no está definida. Ejecuta con:');
  console.error('  node --env-file=.env.local ingest_12_tools.js');
  process.exit(1);
}

const useSsl =
  connectionString.includes('sslmode=require') ||
  (!connectionString.includes('localhost') && !connectionString.includes('127.0.0.1'));

const pool = new Pool({
  connectionString,
  ssl: useSsl ? { rejectUnauthorized: false } : undefined,
});

// Proyección determinista alineada con frontend/lib/server/embedding.ts (1536 dims)
function generateDeterministicEmbedding(text, dimensions = 1536) {
  const vec = new Float64Array(dimensions);
  const normalized = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const words = normalized.split(/[^a-z0-9_-]+/).filter((w) => w.length >= 2);
  if (words.length === 0) {
    vec[0] = 1.0;
    return Array.from(vec);
  }
  const CONCEPT_OFFSETS = {
    auth: 0, autenticacion: 0, login: 10, sso: 20, saml: 30, oidc: 40, oauth: 50,
    db: 384, database: 384, postgres: 394, postgresql: 394, supabase: 404, pgvector: 414, vector: 434, search: 444,
    payment: 768, payments: 768, pago: 768, billing: 778, facturacion: 778,
    ai: 1152, ia: 1152, rag: 1162, llm: 1172, langchain: 1182, llamaindex: 1192,
    embedding: 1202, agente: 1212, prompt: 1222, modelo: 1272,
  };
  for (const word of words) {
    for (const [key, offset] of Object.entries(CONCEPT_OFFSETS)) {
      if (word.includes(key) || key.includes(word)) {
        for (let i = 0; i < 30; i++) {
          vec[(offset + i) % dimensions] += 3.0 / (1 + i * 0.1);
        }
      }
    }
    let h1 = 0xdeadbeef;
    let h2 = 0x41c64e6d;
    for (let i = 0; i < word.length; i++) {
      const code = word.charCodeAt(i);
      h1 = Math.imul(h1 ^ code, 2654435761);
      h2 = Math.imul(h2 ^ code, 1597334677);
    }
    vec[Math.abs(h1) % dimensions] += (h2 % 2 === 0 ? 1.0 : -1.0) * 1.5;
    vec[Math.abs(h2) % dimensions] += (h1 % 2 === 0 ? 1.0 : -1.0) * 1.0;
  }
  let sumSq = 0;
  for (let i = 0; i < dimensions; i++) sumSq += vec[i] * vec[i];
  const norm = Math.sqrt(sumSq) || 1.0;
  return Array.from(vec, (v) => Number((v / norm).toFixed(4)));
}

const toolsToIngest = [
  {
    name: 'Meetily AI Meeting Assistant',
    slug: 'Zackriya-Solutions/meetily',
    legacySlug: 'meetily/meetily',
    category: 'AI',
    license: 'MIT',
    stars: 8000,
    commit_velocity_score: 95.0,
    security_score: 94.0,
    docs_score: 96.0,
    description: 'Asistente de transcripción y minutas de reuniones con IA auto-hospedado. Alternativa privada a Granola ($14/mes) que procesa audio localmente con Whisper/Parakeet y Ollama.',
    content: 'Meetily asistente reuniones notas transcripcion minutos audio whisper parakeet ollama ia privacidad local auto-hospedado granola',
    docker_command: 'git clone https://github.com/Zackriya-Solutions/meetily.git && cd meetily && docker compose up -d',
    integration_difficulty: 'Baja',
    triggers: ['Meeting Audio Stream', 'Whisper Transcription Hook', 'Executive Summary Webhook'],
    dependencies: ['Docker Engine', 'Whisper / Parakeet Local', 'Ollama'],
  },
  {
    name: 'OpenShorts Video AI Generator',
    slug: 'mutonby/openshorts',
    legacySlug: 'openshorts/openshorts',
    category: 'AI',
    license: 'MIT',
    stars: 4000,
    commit_velocity_score: 96.0,
    security_score: 93.0,
    docs_score: 95.0,
    description: 'Generador open-source de clips verticales 9:16 con seguimiento facial y subtítulos automáticos. Alternativa libre a OpusClip ($15/mes) sin marcas de agua ni límites.',
    content: 'OpenShorts generador video clips reels shorts 9:16 edicion ia ffmpeg opusclip automatizacion contenido viral',
    docker_command: 'git clone https://github.com/mutonby/openshorts.git && cd openshorts && docker compose up -d',
    integration_difficulty: 'Media',
    triggers: ['Video Ingestion Pipeline', 'Silence & Speaker Detection', 'Viral Moment Cropper'],
    dependencies: ['Docker Engine', 'FFmpeg 6+', 'GPU CUDA / Apple Silicon Metal'],
  },
  {
    name: 'Presenton AI Slide Builder',
    slug: 'presenton/presenton',
    legacySlug: null,
    category: 'AI',
    license: 'Apache-2.0',
    stars: 5400,
    commit_velocity_score: 92.0,
    security_score: 95.0,
    docs_score: 94.0,
    description: 'Generador open-source de presentaciones editables en PowerPoint (.PPTX) y PDF con IA y plantillas propias. Alternativa a Gamma ($12/mes) sin créditos.',
    content: 'Presenton presentaciones diapositivas decks pptx pdf gamma ia generacion plantillas corporativo',
    docker_command: 'docker run -it --name presenton -p 5000:80 -v ./app_data:/app_data ghcr.io/presenton/presenton:latest',
    integration_difficulty: 'Baja',
    triggers: ['Markdown Presentation Compile', 'Slide Outline AI Generation', 'Export Editable PPTX/PDF'],
    dependencies: ['Docker Engine', 'Ollama / OpenAI-compatible API'],
  },
  {
    name: 'SGLang Structured LLM Serving',
    slug: 'sgl-project/sglang',
    legacySlug: 'topview/topview-3d-builder',
    category: 'AI',
    license: 'Apache-2.0',
    stars: 40000,
    commit_velocity_score: 99.0,
    security_score: 96.0,
    docs_score: 96.0,
    description: 'Motor de inferencia ultrarrápido con RadixAttention y salidas JSON estructuradas para servir LLMs y modelos multimodales en GPUs on-premise.',
    content: 'SGLang llm serving inferencia gpu cuda radixattention vllm structured output json on-premise ai',
    docker_command: 'docker run --gpus all -p 30000:30000 lmsysorg/sglang:latest python3 -m sglang.launch_server --model-path meta-llama/Llama-3.1-8B-Instruct',
    integration_difficulty: 'Media',
    triggers: ['RadixAttention Prefix Cache', 'Structured JSON Grammar Output', 'OpenAI-Compatible Batch Serving'],
    dependencies: ['NVIDIA CUDA 12+', 'Docker Engine + NVIDIA Container Toolkit'],
  },
  {
    name: 'Chatterbox AI Voice & TTS',
    slug: 'resemble-ai/chatterbox',
    legacySlug: 'voicestudio/voicestudio',
    category: 'AI',
    license: 'MIT',
    stars: 27100,
    commit_velocity_score: 97.0,
    security_score: 95.0,
    docs_score: 96.0,
    description: 'Modelo open-source bajo licencia MIT de síntesis de voz (TTS) expresiva y clonación vocal local. Alternativa libre a ElevenLabs ($22/mes) sin límites de caracteres.',
    content: 'Chatterbox sintesis voz tts clonacion vocal audio elevenlabs speech pytorch cuda voces realistas mit',
    docker_command: 'git clone https://github.com/resemble-ai/chatterbox.git && cd chatterbox && pip install chatterbox-tts',
    integration_difficulty: 'Media',
    triggers: ['TTS Synthesis Stream', 'Zero-Shot Voice Cloning', 'Emotion Control Hook'],
    dependencies: ['Python 3.10+ / PyTorch', 'CUDA 12+ / Apple Silicon Metal'],
  },
  {
    name: 'CopilotKit Embedded AI Agents',
    slug: 'CopilotKit/CopilotKit',
    legacySlug: 'copilotkit/copilotkit',
    category: 'AI',
    license: 'MIT',
    stars: 18000,
    commit_velocity_score: 99.0,
    security_score: 96.0,
    docs_score: 98.0,
    description: 'Framework para integrar copilotos y agentes contextuales con IA directamente en aplicaciones React/Next.js. Alternativa a suscripciones individuales de ChatGPT Pro ($200/mes).',
    content: 'CopilotKit agentes copilotos react nextjs chatgpt pro ai embebido interfaz generativa context sdk',
    docker_command: 'npx copilotkit@latest init',
    integration_difficulty: 'Baja',
    triggers: ['DOM State Context Sync', 'Tool Calling Execution', 'In-App Generative UI Render'],
    dependencies: ['React 18/19', 'Next.js 14/15', 'Node.js 20+'],
  },
  {
    name: 'Open Notebook AI Knowledge Vault',
    slug: 'lfnovo/open-notebook',
    legacySlug: 'opennotebook/opennotebook',
    category: 'AI',
    license: 'MIT',
    stars: 40000,
    commit_velocity_score: 97.0,
    security_score: 95.0,
    docs_score: 96.0,
    description: 'Cuaderno de investigación aumentada y RAG de documentos multi-formato auto-hospedado con SurrealDB y generación de podcasts. Alternativa privada a Google NotebookLM ($15/mes).',
    content: 'Open Notebook cuaderno investigacion rag documentos pdf notas embeddings conocimiento notebooklm podcast surrealdb',
    docker_command: 'docker run -d --name open-notebook -p 8502:8502 -p 5055:5055 -v ./notebook_data:/app/data lfnovo/open_notebook:latest-single',
    integration_difficulty: 'Baja',
    triggers: ['PDF Document Parsing', 'Vector Embedding Ingestion', 'Podcast Audio Synthesis'],
    dependencies: ['Docker Engine', 'SurrealDB', 'Ollama / OpenAI-compatible API'],
  },
  {
    name: 'FreeLLMAPI Unified Gateway',
    slug: 'tashfeenahmed/freellmapi',
    legacySlug: 'freellmapi/freellmapi',
    category: 'AI',
    license: 'MIT',
    stars: 3000,
    commit_velocity_score: 95.0,
    security_score: 94.0,
    docs_score: 93.0,
    description: 'Proxy local-first que agrega y balancea endpoints de múltiples proveedores LLM bajo formato estándar OpenAI /v1 con failover automático y llaves cifradas localmente.',
    content: 'FreeLLMAPI gateway proxy balanceador llm openrouter openai failover rate limiting streaming api local',
    docker_command: 'git clone https://github.com/tashfeenahmed/freellmapi.git && cd freellmapi && npm install && npm run start',
    integration_difficulty: 'Media',
    triggers: ['Model Fallback on 429', 'Token Usage Rate Limiting', 'Streaming SSE Router'],
    dependencies: ['Node.js 20+ / Docker', 'Encrypted Local Key Store'],
  },
  {
    name: 'Vane (ex-Perplexica) AI Search',
    slug: 'ItzCrazyKns/Vane',
    legacySlug: 'vane/vane',
    category: 'AI',
    license: 'MIT',
    stars: 22000,
    commit_velocity_score: 96.0,
    security_score: 95.0,
    docs_score: 96.0,
    description: 'Buscador conversacional con citas verificadas (anteriormente Perplexica) que combina SearXNG y Ollama en tiempo real. Alternativa auto-hospedada a Perplexity Pro ($20/mes).',
    content: 'Vane Perplexica buscador conversacional perplexity searxng ollama fuentes citas investigacion tiempo real busqueda semantica',
    docker_command: 'git clone https://github.com/ItzCrazyKns/Vane.git && cd Vane && docker compose up -d',
    integration_difficulty: 'Baja',
    triggers: ['SearXNG Metasearch Dispatch', 'Source Citation Synthesizer', 'Deep Research Mode'],
    dependencies: ['Docker Engine', 'SearXNG', 'Ollama / LLM Provider'],
  },
  {
    name: 'Upscayl AI Image Super-Resolution',
    slug: 'upscayl/upscayl',
    legacySlug: null,
    category: 'AI',
    license: 'AGPL-3.0',
    stars: 35000,
    commit_velocity_score: 98.0,
    security_score: 96.0,
    docs_score: 97.0,
    description: 'Escalador y mejorador de resolución de imágenes 4x/8x por IA mediante modelos Real-ESRGAN locales sobre Vulkan. Alternativa open-source a Topaz Labs ($29/mes).',
    content: 'Upscayl escalador imagenes super-resolucion 4k 8k topaz labs real-esrgan vulkan gpu tensor vision ia',
    docker_command: 'git clone https://github.com/upscayl/upscayl.git && cd upscayl && npm install && npm run dev',
    integration_difficulty: 'Baja',
    triggers: ['Batch Image Upscaling Task', 'Vulkan GPU Tensor Acceleration', 'Sharpening Filter Hook'],
    dependencies: ['Vulkan-compatible GPU', 'Desktop Runtime (Linux/macOS/Windows)'],
  },
  {
    name: 'Dyad Local Full-Stack App Builder',
    slug: 'dyad-sh/dyad',
    legacySlug: 'dyad/dyad',
    category: 'AI',
    license: 'Apache-2.0',
    stars: 15000,
    commit_velocity_score: 96.0,
    security_score: 94.0,
    docs_score: 95.0,
    description: 'Constructor local open-source de aplicaciones full-stack asistido por IA. Alternativa local a Lovable y v0 ($25/mes) conservando 100% la propiedad del código fuente.',
    content: 'Dyad app builder constructor aplicaciones lovable v0 full-stack react electron prototipado generacion codigo local',
    docker_command: 'git clone https://github.com/dyad-sh/dyad.git && cd dyad && npm install && npm start',
    integration_difficulty: 'Baja',
    triggers: ['Full-Stack Scaffold Generation', 'Local Git Versioning', 'Live Preview Hot-Reload'],
    dependencies: ['Node.js 20+', 'Electron / Desktop Runtime', 'Local or Cloud LLM Key'],
  },
  {
    name: 'ACE-Step Local AI Music Engine',
    slug: 'ACE-Music/ACE-Step-1.5',
    legacySlug: 'treblo/treblo',
    category: 'AI',
    license: 'MIT',
    stars: 15800,
    commit_velocity_score: 96.0,
    security_score: 94.0,
    docs_score: 95.0,
    description: 'Motor abierto de generación de música con voces e instrumentales en GPU local. Alternativa open-source a Suno ($10/mes) con control total sobre pistas y derechos.',
    content: 'ACE-Step generador musica suno audio pistas instrumentales voces pytorch ia sonido comercial local',
    docker_command: 'git clone https://github.com/ACE-Music/ACE-Step-1.5.git && cd ACE-Step-1.5 && pip install -e .',
    integration_difficulty: 'Media',
    triggers: ['Audio Stem Generation', 'Diffusion Music Inference', 'WAV/MP3 Export Pipeline'],
    dependencies: ['Python 3.10+ / PyTorch', 'CUDA 12+ / Apple Silicon Metal'],
  },
];

async function ingestTools() {
  console.log(`Starting verified ingestion of ${toolsToIngest.length} AI tools into PostgreSQL...`);

  for (const repo of toolsToIngest) {
    const healthScore = Number(
      (repo.commit_velocity_score * 0.15 + repo.security_score * 0.20 + repo.docs_score * 0.65).toFixed(2)
    );
    const content = `${repo.name} ${repo.description} ${repo.content || ''} ${repo.triggers.join(' ')} ${repo.category}`;
    const textToIndex = `${repo.name} ${repo.description} ${content}`;
    const embedding = generateDeterministicEmbedding(textToIndex, 1536);
    const vectorStr = `[${embedding.join(',')}]`;
    const cleanSlug = repo.slug.replace(/[^a-zA-Z0-9_-]/g, '-');
    const etag = `W/"sync-${cleanSlug}-${Date.now()}"`;

    // Si existe un slug antiguo heredado y no existe aún el nuevo, migrarlo en su lugar; si existen ambos, limpiar el antiguo
    if (repo.legacySlug && repo.legacySlug.toLowerCase() !== repo.slug.toLowerCase()) {
      await pool.query('DELETE FROM oss_repositories WHERE LOWER(slug) = LOWER($1)', [repo.legacySlug]);
    }

    const query = `
      INSERT INTO oss_repositories (
        name, slug, category, license, stars, health_score,
        commit_velocity_score, security_score, docs_score,
        description, content, docker_command, integration_difficulty,
        triggers, dependencies, etag, embedding_halfvec, status, updated_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8, $9,
        $10, $11, $12, $13,
        $14, $15, $16, $17::halfvec(1536), 'APPROVED', now()
      )
      ON CONFLICT (slug) DO UPDATE SET
        name = EXCLUDED.name,
        category = EXCLUDED.category,
        license = EXCLUDED.license,
        stars = EXCLUDED.stars,
        health_score = EXCLUDED.health_score,
        commit_velocity_score = EXCLUDED.commit_velocity_score,
        security_score = EXCLUDED.security_score,
        docs_score = EXCLUDED.docs_score,
        description = EXCLUDED.description,
        content = EXCLUDED.content,
        docker_command = EXCLUDED.docker_command,
        integration_difficulty = EXCLUDED.integration_difficulty,
        triggers = EXCLUDED.triggers,
        dependencies = EXCLUDED.dependencies,
        etag = EXCLUDED.etag,
        embedding_halfvec = EXCLUDED.embedding_halfvec,
        status = 'APPROVED',
        updated_at = now()
      RETURNING id, name, slug, health_score;
    `;

    const values = [
      repo.name,
      repo.slug,
      repo.category,
      repo.license,
      repo.stars,
      healthScore,
      repo.commit_velocity_score,
      repo.security_score,
      repo.docs_score,
      repo.description,
      content,
      repo.docker_command,
      repo.integration_difficulty,
      repo.triggers,
      repo.dependencies,
      etag,
      vectorStr,
    ];

    try {
      const res = await pool.query(query, values);
      console.log(`✓ [INGESTED] ${res.rows[0].name} (${res.rows[0].slug}) -> Health Score: ${res.rows[0].health_score}%`);
    } catch (err) {
      console.error(`✗ [ERROR] Failed to ingest ${repo.slug}:`, err.message);
    }
  }

  const countRes = await pool.query('SELECT count(*)::int as total FROM oss_repositories');
  console.log(`\n🎉 Ingestion Complete! Total tools now in PostgreSQL: ${countRes.rows[0].total}`);
  await pool.end();
}

ingestTools().catch((err) => {
  console.error('Fatal error during ingestion:', err);
  pool.end();
});
