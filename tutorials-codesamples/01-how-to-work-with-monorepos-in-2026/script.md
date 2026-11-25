problems:
- we need a way to generate the vlt.json (why don't vlt init?)

script:
    download vlt
        npm install -g vlt
    duplicate kickstarter
        cp -r _kickstarter my-monorepo && cd my-monorepo
    change package.json
        workspaces: [
            "packages/*",
            "apps/*"
        ]

    vlt install

    vlr start                      → 18/11/2026, 18-11-2026
    vlr start:web                  → hello world page

--- 
  AI
    
    vlt setup --skills
    vlt skills init -w packages/string-util string-util
        // show that they should fill it 
        // show skills from logger and date-util

    vlt skills link -y

---
    CLI

    vlt deploy -w apps/cli dist/apps/cli
    node dist/apps/cli/index.ts
        error not found

    vlt install -w apps/cli/ @erickwendel/date-util
    vlt install -w apps/cli/ @erickwendel/logger

    index.ts
        import DateUtil from '@erickwendel/date-util'
        import Logger from '@erickwendel/logger'

    vlr start:cli
        should work

    vlt deploy -w apps/cli dist/apps/cli
    node dist/apps/cli/index.ts
        should work
--- 
    WEB

    vlt install -D -w apps/web/ vite@8.3.8 // need to check why vlr --yes won't install it
    vlr start:web 
        error not found
    
    vlt install --workspace-group apps @erickwendel/date-util @erickwendel/logger
    vlr start:web 
        should work

    one version for everyone
        vlt install --save-dev --workspace-group packages 'c8@10.1.3' // need to check the right command to add automatically to the catalog without changing the vlt.json
---
    GRAPH

    query the graph // need to test so every command returns data here
        vlt query ':workspace:has(> @erickwendel/string-util)'
        vlr --scope=':workspace:has(> #@erickwendel/string-util)' test
        vlt query ':scripts'       → fsevents (inside Vite), never ran

        vulnerable package
            install a vulnerable package like 'lodash'
            vlt query ':vulnerable'

            install deprecated package like 'left-pad'
            vlt query ':deprecated'

            install outdated package like 'react@16'
            vlt query ':outdated'
  