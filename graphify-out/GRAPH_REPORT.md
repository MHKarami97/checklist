# Graph Report - checklist  (2026-12-09)

## Corpus Check
- Corpus is ~26,179 words - fits in a single context window. You may not need a graph.

## Summary
- 345 nodes · 676 edges · 16 communities (9 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- App Shell & Vue Components
- CloudSyncService
- Default Checklists & Factory
- Cloud Backup Card UI
- ChecklistCategory Model
- package.json Dependencies
- GitHub Deploy Workflow
- CloudBackupCodec
- Item Filter Strategies
- ChecklistRepository
- StorageService
- Drive AppData Client
- Google Auth Service
- CloudKeyVault

## God Nodes (most connected - your core abstractions)
1. `CloudSyncService` - 41 edges
2. `CloudSyncError` - 18 edges
3. `vue` - 17 edges
4. `ChecklistCategory` - 17 edges
5. `ChecklistRepository` - 15 edges
6. `ChecklistTemplate` - 14 edges
7. `ChecklistItem` - 13 edges
8. `DriveAppDataClient` - 11 edges
9. `CloudKeyVault` - 10 edges
10. `GoogleAuthService` - 10 edges

## Surprising Connections (you probably didn't know these)
- `handleRestore()` --calls--> `toUserMessage()`  [EXTRACTED]
  src/components/cloud/CloudConflictModal.vue → src/services/cloud/CloudSyncError.js
- `handleKeepLocal()` --calls--> `toUserMessage()`  [EXTRACTED]
  src/components/cloud/CloudConflictModal.vue → src/services/cloud/CloudSyncError.js
- `run()` --calls--> `toUserMessage()`  [EXTRACTED]
  src/components/cloud/CloudBackupCard.vue → src/services/cloud/CloudSyncError.js
- `handleDeleteTemplate()` --calls--> `requestConfirm()`  [EXTRACTED]
  src/views/ChecklistDetailView.vue → src/composables/useConfirm.js
- `handleRemoveItem()` --calls--> `requestConfirm()`  [EXTRACTED]
  src/views/ChecklistDetailView.vue → src/composables/useConfirm.js

## Import Cycles
- None detected.

## Communities (16 total, 7 thin omitted)

### Community 0 - "App Shell & Vue Components"
Cohesion: 0.06
Nodes (14): vue, vue-router, {
  needRefresh,
  updateServiceWorker,
}, useConfirm(), cancelAction(), confirmAction(), requestConfirm(), useDebouncedValue() (+6 more)

### Community 2 - "Default Checklists & Factory"
Cohesion: 0.10
Nodes (20): defaultChecklistDefinitions, ChecklistFactory, DefaultsReconciler, applyItemStrategy(), addCategory(), addItem(), applyTheme(), createCustomTemplate() (+12 more)

### Community 3 - "Cloud Backup Card UI"
Cohesion: 0.12
Nodes (17): handleBackupNow(), handleConnect(), handleDisableEncryption(), handleDisconnect(), handleEnableEncryption(), handleRollback(), run(), handleKeepLocal() (+9 more)

### Community 4 - "ChecklistCategory Model"
Cohesion: 0.10
Nodes (4): ChecklistCategory, ChecklistItem, ChecklistTemplate, mergeTemplates()

### Community 5 - "package.json Dependencies"
Cohesion: 0.10
Nodes (26): dependencies, pinia@^2.1.7, vue@^3.4.21, vue-router@^4.3.0, devDependencies, autoprefixer@^10.4.19, postcss@^8.4.38, tailwindcss@^3.4.3 (+18 more)

### Community 6 - "GitHub Deploy Workflow"
Cohesion: 0.08
Nodes (25): runs-on, steps, environment, needs, runs-on, steps, name, url (+17 more)

### Community 7 - "CloudBackupCodec"
Cohesion: 0.23
Nodes (11): CloudBackupCodec, bufferToHex(), decryptWithKey(), deriveKey(), encryptWithKey(), getRandomBytes(), hashSha256(), hexToBuffer() (+3 more)

### Community 8 - "Item Filter Strategies"
Cohesion: 0.17
Nodes (8): AllItemsStrategy, AlphabeticalSortStrategy, BaseStrategy, CompletedOnlyStrategy, FilterStrategies, NewestFirstSortStrategy, PendingOnlyStrategy, SortStrategies

### Community 10 - "StorageService"
Cohesion: 0.27
Nodes (3): checklistRepository, StorageService, storageService

## Knowledge Gaps
- **3 isolated node(s):** `defaultChecklistDefinitions`, `ICON_PATHS`, `DEFAULT_CLOUD_STATE`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 103 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `CloudSyncService` connect `CloudSyncService` to `Cloud Backup Card UI`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **What connects `defaultChecklistDefinitions`, `ICON_PATHS`, `DEFAULT_CLOUD_STATE` to the rest of the system?**
  _3 weakly-connected nodes found - possible missing edges._
- **Should `App Shell & Vue Components` be split into smaller, more focused modules?**
  _Cohesion score 0.06038961038961039 - nodes in this community are weakly interconnected._
- **Why does `vue` connect `App Shell & Vue Components` to `Cloud Backup Card UI`, `package.json Dependencies`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `CloudSyncService` be split into smaller, more focused modules?**
  _Cohesion score 0.13846153846153847 - nodes in this community are weakly interconnected._
- **Why does `pinia` connect `package.json Dependencies` to `App Shell & Vue Components`, `Default Checklists & Factory`, `Cloud Backup Card UI`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `Default Checklists & Factory` be split into smaller, more focused modules?**
  _Cohesion score 0.0953058321479374 - nodes in this community are weakly interconnected._