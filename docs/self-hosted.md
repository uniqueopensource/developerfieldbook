# Self-hosted software guide

[Toolkit home](../README.md) · [All chapters](README.md)

Self-hosting gives you control of the server and data. It also makes you responsible for updates, storage, backups, privacy, and recovery. Start on a private development machine or LAN. Use a managed product when nobody will own those chores.

## Keep Kubernetes environment differences small

[Kustomize](https://kubectl.docs.kubernetes.io/guides/introduction/kustomize/). Build a base and a staging overlay that differ only in replicas and resource limits. Inspect the rendered manifests to confirm an overlay isn't accidentally changing selectors or replacing unrelated lists.

## Pick one service to start

| Need | Try | What to evaluate first |
| --- | --- | --- |
| Git hosting | [Forgejo](https://forgejo.org/docs/latest/) or [Gitea](https://docs.gitea.com/) | Repo import, access roles, off-machine repo and database backup. |
| CI | [Woodpecker](https://woodpecker-ci.org/docs/intro) | Isolate build runners, restrict secrets, and preserve artifacts you need. |
| Internal app deployment | [Coolify](https://coolify.io/docs/) or [Dokku](https://dokku.com/docs/) | Compare supported infrastructure, host maintenance, app logs and restore procedure. |
| Gateway and TLS | [Caddy](https://caddyserver.com/docs/) or [Traefik](https://doc.traefik.io/traefik/) | Start privately. Check authentication, routing, certificate renewal, and where exposed services can be reached. |
| Database | [PostgreSQL](https://www.postgresql.org/docs/) or [MariaDB](https://mariadb.com/docs/) | Run migrations and restore a snapshot on a separate test instance. A single local app may only need SQLite. |
| Object and file storage | [Garage](https://garagehq.deuxfleurs.fr/documentation/), [Nextcloud](https://docs.nextcloud.com/), [Syncthing](https://docs.syncthing.net/) | Pick object API, web sharing, or peer sync based on the job. Sync is not backup. |
| Backups | [restic](https://restic.readthedocs.io/) or [BorgBackup](https://borgbackup.readthedocs.io/) | Use a separate destination, keep credentials recoverable and verify a clean restore. |
| Uptime and dashboards | [Uptime Kuma](https://github.com/louislam/uptime-kuma), [Prometheus](https://prometheus.io/docs/), [Grafana OSS](https://grafana.com/oss/grafana/) | Start with one health check and actionable alert. Track retention and disk growth. |
| Website analytics | [Umami](https://umami.is/docs) or [Matomo](https://matomo.org/) | Set retention and consent/data handling before adding analytics to a public site. |
| Notes and internal documentation | [BookStack](https://www.bookstackapp.com/docs/), [Wiki.js](https://docs.requarks.io/), [HedgeDoc](https://docs.hedgedoc.org/) | Test search, export, roles, and account removal. |
| Communication | [Matrix/Synapse](https://element-hq.github.io/synapse/latest/) or [Zulip](https://zulip.readthedocs.io/) | Start with a small group; plan moderation, backups and upgrades. |
| Dashboards and data exploration | [Metabase](https://www.metabase.com/docs/latest/), [Apache Superset](https://superset.apache.org/docs/) | Use a read-only database user; some hosted or enterprise features are separate. |
| Forms and surveys | [LimeSurvey](https://www.limesurvey.org/) or [Formbricks](https://formbricks.com/docs) | Look at supported privacy controls, plans, exports and required maintenance. |
| RSS and read-it-later | [FreshRSS](https://freshrss.github.io/FreshRSS/en/), [wallabag](https://www.wallabag.org/) | Check export formats and scheduled fetches; better as a first lab than public email hosting. |
| Media and photos | [Jellyfin](https://jellyfin.org/docs/), [Immich](https://immich.app/docs/) | Test transcoding and storage needs; use your own or licensed media and back it up separately. |
| Local AI UI | [Open WebUI](https://docs.openwebui.com/) with [Ollama](https://ollama.com/) | Check project and model licenses, memory and where requests go. Avoid exposing your endpoint publicly. |
| Search and indexing | [Meilisearch](https://www.meilisearch.com/docs), [Typesense](https://typesense.org/docs/) | Measure index storage and decide how to rebuild if a drive fails. |

## Check that a snapshot can actually be restored

| Need | Tool | First check |
| --- | --- | --- |
| Create encrypted snapshots across supported storage backends | [Kopia](https://kopia.io/docs/getting-started/) | Disconnect from the original test folder after taking a snapshot. Restore a directory to a separate folder using the recovery credentials. |

A completed backup is not a recovery test. Store recovery credentials separately, estimate restore time, and check which folders and permissions are included.

## Starter project: a private team wiki

1. Pick a supported install method from the chosen project’s official docs. Record the version and platform; use a private lab and made-up content.
2. Set up a separate admin account and regular user. Verify the regular account has only the access it needs. Do not publish admin interfaces or credentials.
3. Create a page, export it, back up the app data, and restore the backup in a separate test instance. Verify attachment access and permissions after restore.
4. Keep an update checklist and a rollback note. Estimate compute, storage, off-machine backups, and time before moving real data.

Free software does not mean free infrastructure. Check the exact edition and license for each project, especially if you plan to resell hosting or rebrand the service. For categories beyond these picks, see the complete [Awesome Selfhosted GitHub index](https://github.com/awesome-selfhosted/awesome-selfhosted) and its [browsable catalog](https://awesome-selfhosted.net/). These notes are independently written; the upstream catalog stays the source for its complete inventory.

## Test an automation with harmless inputs first

[Activepieces](https://www.activepieces.com/docs). Build a local sample that takes a synthetic record and formats a result. Turn off any real delivery actions until you can see which branch runs and how inputs are stored.
