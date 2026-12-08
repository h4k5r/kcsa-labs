window.KCSA_MOCKS = window.KCSA_MOCKS || [];

window.KCSA_MOCKS.push({
  id: "mock-2",
  title: "Mock Exam 2: RBAC, Pod Security, Network & Threat Model",
  subtitle: "30-question simulation emphasizing authorization edge cases, network isolation, and Kubernetes attack vectors.",
  durationMinutes: 45,
  passingScore: 75,
  questions: [
    // 1. Overview of Cloud Native Security (4 questions)
    {
      id: "m2-q1",
      domain: "Overview of Cloud Native Security",
      topic: "Minimal Base Images",
      question: "Why are 'distroless' or minimal base images (lacking a shell, package manager, and coreutils) recommended for production Kubernetes workloads?",
      options: [
        "They allow containers to run in `privileged: true` mode safely",
        "They shrink the attack surface, reduce the number of CVEs, and remove tools (`sh`, `curl`, `apt`) that attackers rely on post-exploitation",
        "They eliminate the need for Kubernetes NetworkPolicies",
        "They automatically sign the container image with Cosign"
      ],
      correct: 1,
      explanation: "Minimal/distroless images contain only the application and its runtime dependencies. Without a shell or package manager, an attacker who achieves code execution has a much harder time downloading payloads or pivoting."
    },
    {
      id: "m2-q2",
      domain: "Overview of Cloud Native Security",
      topic: "Cloud Infrastructure Security",
      question: "How should a Kubernetes cluster running on a public cloud handle access to the cloud provider's Instance Metadata Service (IMDS, e.g., `169.254.169.254`) from Pods?",
      options: [
        "Allow all Pods to query IMDSv1 freely so they can share the node's IAM role",
        "Restrict IMDS access (via NetworkPolicy/iptables or IMDSv2 hop limits) and use workload identity federation (e.g., IRSA / Workload Identity) instead of node-wide IAM permissions",
        "Store the cloud root account keys in a cluster-wide ConfigMap",
        "Disable TLS on kube-apiserver"
      ],
      correct: 1,
      explanation: "If Pods can query IMDS freely, a compromised container can steal the worker node's cloud IAM credentials. Blocking IMDS from Pods (or enforcing IMDSv2 with hop limit 1) and using fine-grained Workload Identity prevents lateral movement to cloud APIs."
    },
    {
      id: "m2-q3",
      domain: "Overview of Cloud Native Security",
      topic: "Seccomp",
      question: "What does a `seccomp` (Secure Computing Mode) profile do for a Linux container?",
      options: [
        "It encrypts container storage volumes",
        "It filters and restricts which Linux system calls (syscalls) a container process is allowed to invoke",
        "It isolates the container's network namespace from the host",
        "It scans container images for secrets before deployment"
      ],
      correct: 1,
      explanation: "Seccomp restricts the syscalls a process can make to the Linux kernel. Using `RuntimeDefault` blocks dozens of dangerous syscalls (like `kexec_load`, `mount`, `ptrace`) that are rarely needed by normal apps."
    },
    {
      id: "m2-q4",
      domain: "Overview of Cloud Native Security",
      topic: "Immutable Infrastructure",
      question: "In cloud-native security, what does the principle of 'immutable infrastructure' mean for running containers?",
      options: [
        "Containers are patched in place via SSH and `apt-get upgrade`",
        "Running containers are never modified or patched live; instead, a new image is built, scanned, and rolled out to replace old Pods",
        "Pods are never restarted even if they fail liveness probes",
        "etcd data cannot be updated after cluster creation"
      ],
      correct: 1,
      explanation: "Immutable infrastructure means never patching or mutating live servers/containers. Updates happen by building a fresh, verified image and redeploying, which also pairs well with `readOnlyRootFilesystem: true`."
    },

    // 2. Kubernetes Cluster Component Security (7 questions)
    {
      id: "m2-q5",
      domain: "Kubernetes Cluster Component Security",
      topic: "NodeRestriction",
      question: "What does the `NodeRestriction` admission plugin protect against?",
      options: [
        "Users creating Pods with `latest` image tags",
        "A compromised Kubelet modifying Node objects or Pods belonging to other nodes, or setting arbitrary node labels",
        "External traffic reaching NodePort services",
        "Containers writing to `/tmp`"
      ],
      correct: 1,
      explanation: "`NodeRestriction` limits a Kubelet so it can only modify its own Node object and Pod objects bound to itself, and prevents it from modifying security-sensitive labels (like `node-restriction.kubernetes.io/`)."
    },
    {
      id: "m2-q6",
      domain: "Kubernetes Cluster Component Security",
      topic: "kube-apiserver Authorization",
      question: "Which authorization mode should NEVER be enabled in a production Kubernetes cluster?",
      options: [
        "RBAC",
        "Node",
        "Webhook",
        "AlwaysAllow"
      ],
      correct: 3,
      explanation: "`AlwaysAllow` permits every authenticated (and unauthenticated, if anonymous auth is on) request without checking permissions. Production clusters should use `Node,RBAC` (and optionally `Webhook`)."
    },
    {
      id: "m2-q7",
      domain: "Kubernetes Cluster Component Security",
      topic: "Control Plane Isolation",
      question: "Why is it a best practice to prevent general application workloads from being scheduled onto control plane nodes?",
      options: [
        "Control plane nodes do not have network interfaces",
        "A container escape or resource exhaustion on a control plane node could compromise etcd, kube-apiserver, or cluster-admin credentials",
        "kube-scheduler cannot schedule Pods on nodes with more than 4 CPUs",
        "Kubelet does not run on control plane nodes"
      ],
      correct: 1,
      explanation: "Control plane nodes host sensitive static Pods/binaries and PKI keys (CA keys, etcd certs). Tainting control plane nodes (`node-role.kubernetes.io/control-plane:NoSchedule`) isolates them from tenant workloads."
    },
    {
      id: "m2-q8",
      domain: "Kubernetes Cluster Component Security",
      topic: "kube-controller-manager",
      question: "Which `kube-controller-manager` flag ensures each ServiceAccount receives its own unique signing/authentication context and that Pod-level credentials are isolated?",
      options: [
        "--use-service-account-credentials=true",
        "--allocate-node-cidrs=false",
        "--profiling=true",
        "--bind-address=0.0.0.0"
      ],
      correct: 0,
      explanation: "Setting `--use-service-account-credentials=true` causes each controller in `kube-controller-manager` to run using its own dedicated ServiceAccount rather than a single shared superuser credential."
    },
    {
      id: "m2-q9",
      domain: "Kubernetes Cluster Component Security",
      topic: "Kubelet Read-Only Port",
      question: "Why should the Kubelet's read-only port (`--read-only-port`, typically `10255`) be disabled (`0`)?",
      options: [
        "It conflicts with CoreDNS on port 53",
        "It exposes unauthenticated node and Pod metadata/metrics to anyone who can reach the node's IP",
        "It prevents Prometheus from scraping metrics over HTTPS",
        "It disables container liveness probes"
      ],
      correct: 1,
      explanation: "Port 10255 serves Kubelet health, Pod lists, and metrics without authentication or TLS. Disabling it (`readOnlyPort: 0`) forces monitoring tools to use the authenticated HTTPS port 10250."
    },
    {
      id: "m2-q10",
      domain: "Kubernetes Cluster Component Security",
      topic: "Container Storage (CSI)",
      question: "Which Kubernetes storage pattern allows sensitive data to be shared between containers in a Pod in memory only, without writing to the node's disk?",
      options: [
        "hostPath volume",
        "emptyDir with `medium: Memory`",
        "NFS PersistentVolume",
        "local PersistentVolume"
      ],
      correct: 1,
      explanation: "Setting `emptyDir: { medium: Memory }` mounts a RAM-backed `tmpfs` filesystem, ensuring temporary sensitive data is not persisted to the underlying node disk."
    },
    {
      id: "m2-q11",
      domain: "Kubernetes Cluster Component Security",
      topic: "API Server Profiling",
      question: "Why do security benchmarks (such as CIS) recommend setting `--profiling=false` on `kube-apiserver`, `kube-controller-manager`, and `kube-scheduler`?",
      options: [
        "Profiling exposes `/debug/pprof` endpoints that can leak memory/stack details and consume extra CPU",
        "Profiling disables RBAC caching",
        "Profiling prevents etcd snapshots",
        "Profiling allows anonymous users to create Deployments"
      ],
      correct: 0,
      explanation: "The `/debug/pprof` profiler can expose sensitive runtime information and potentially be abused for CPU/memory exhaustion if exposed. Disabling it reduces attack surface."
    },

    // 3. Kubernetes Security Fundamentals (7 questions)
    {
      id: "m2-q12",
      domain: "Kubernetes Security Fundamentals",
      topic: "RBAC Verbs & Wildcards",
      question: "A `Role` grants `verbs: [\"*\"]` on `resources: [\"secrets\"]` in namespace `payments`. What is the main security issue with this rule?",
      options: [
        "It only allows reading Secrets, not listing them",
        "Using wildcard `*` grants unnecessary destructive and read permissions (including `get`, `list`, `watch`, `create`, `delete`, `patch`) instead of least privilege",
        "Wildcards are invalid syntax in Kubernetes YAML",
        "It automatically grants access to Secrets in `kube-system`"
      ],
      correct: 1,
      explanation: "Wildcard `*` violates least privilege. Note also that `list` or `watch` on `secrets` returns the actual Secret values in the response, so even read-only access to Secrets should be tightly scoped (e.g., using `resourceNames` if possible)."
    },
    {
      id: "m2-q13",
      domain: "Kubernetes Security Fundamentals",
      topic: "NetworkPolicy Default Deny",
      question: "What does a `NetworkPolicy` with `podSelector: {}` and `policyTypes: [\"Ingress\", \"Egress\"]` (with no `ingress` or `egress` rules defined) do in a namespace?",
      options: [
        "Allows all traffic in and out of the namespace",
        "Denies all ingress and all egress traffic for every Pod in that namespace",
        "Denies only egress traffic to external IPs",
        "Applies to all namespaces in the cluster"
      ],
      correct: 1,
      explanation: "An empty `podSelector: {}` selects all Pods in that namespace. Because `policyTypes` includes both `Ingress` and `Egress` and no allow rules are specified, all ingress and egress traffic for those Pods is denied."
    },
    {
      id: "m2-q14",
      domain: "Kubernetes Security Fundamentals",
      topic: "Capabilities",
      question: "Which Linux capability, if granted to a container, is nearly equivalent to `root` on the host and can enable container escape?",
      options: [
        "CAP_NET_BIND_SERVICE",
        "CAP_SYS_ADMIN",
        "CAP_CHOWN",
        "CAP_SETUID"
      ],
      correct: 1,
      explanation: "`CAP_SYS_ADMIN` grants a huge range of administrative kernel operations (mounting filesystems, manipulating namespaces, loading BPF programs, etc.) and is frequently used in container escape exploits."
    },
    {
      id: "m2-q15",
      domain: "Kubernetes Security Fundamentals",
      topic: "ServiceAccount Tokens",
      question: "Since Kubernetes v1.22+, how are ServiceAccount tokens mounted into Pods by default (via `BoundServiceAccountTokenVolume`)?",
      options: [
        "As permanent, non-expiring Secrets stored in etcd",
        "As short-lived, audience-bound, automatically rotated projected JWT tokens",
        "As plaintext passwords inside `/etc/passwd`",
        "As static X.509 client certificates valid for 10 years"
      ],
      correct: 1,
      explanation: "Modern Kubernetes uses the TokenRequest API (`BoundServiceAccountTokenVolume`) to project time-bound, audience-bound, and Pod-bound JWTs that rotate automatically, replacing legacy non-expiring Secret-based tokens."
    },
    {
      id: "m2-q16",
      domain: "Kubernetes Security Fundamentals",
      topic: "Authentication",
      question: "Why does Kubernetes NOT have a built-in `User` API object for human administrators?",
      options: [
        "Human users are expected to share the `cluster-admin` ServiceAccount",
        "Kubernetes delegates human user management to external identity mechanisms such as X.509 client certificates, OIDC/OAuth2 providers, or webhook token authenticators",
        "Kubernetes only supports SSH keys for API access",
        "Human users are stored in `kube-system` ConfigMaps"
      ],
      correct: 1,
      explanation: "Kubernetes differentiates between ServiceAccounts (managed as API objects for workloads) and normal Users (managed externally via OIDC, client certs, or auth proxies)."
    },
    {
      id: "m2-q17",
      domain: "Kubernetes Security Fundamentals",
      topic: "Pod Security Standards",
      question: "Under the `Restricted` Pod Security Standard, which `seccompProfile.type` values are permitted?",
      options: [
        "Unconfined or Localhost",
        "RuntimeDefault or Localhost",
        "Any profile, as long as `privileged` is false",
        "Only `Unconfined`"
      ],
      correct: 1,
      explanation: "The `Restricted` profile requires `seccompProfile.type` to be explicitly set to `RuntimeDefault` or `Localhost` (at the Pod or container level)."
    },
    {
      id: "m2-q18",
      domain: "Kubernetes Security Fundamentals",
      topic: "Secrets Management",
      question: "When integrating an external secrets manager (like HashiCorp Vault, AWS Secrets Manager, or Azure Key Vault) with Kubernetes, what is the advantage of using the External Secrets Operator or Secrets Store CSI Driver?",
      options: [
        "They disable RBAC for Pods",
        "They centralize secret rotation, auditing, and encryption outside of etcd, and can avoid persisting secrets in etcd altogether (with CSI)",
        "They allow containers to run as UID 0 safely",
        "They replace the need for TLS on Ingress"
      ],
      correct: 1,
      explanation: "External secret managers provide centralized rotation, HSM backing, and access auditing. The Secrets Store CSI Driver can even mount secrets directly into Pod memory without creating Kubernetes Secret objects in etcd."
    },

    // 4. Kubernetes Threat Model (5 questions)
    {
      id: "m2-q19",
      domain: "Kubernetes Threat Model",
      topic: "Host Namespace Sharing",
      question: "What risk is introduced when a Pod is configured with `hostPID: true`?",
      options: [
        "The Pod can bind to privileged TCP ports below 1024",
        "The Pod can see all processes running on the host node and potentially inspect `/proc/<pid>` or send signals to host/other-container processes",
        "The Pod can automatically create ClusterRoles",
        "The Pod bypasses CNI DNS resolution"
      ],
      correct: 1,
      explanation: "`hostPID: true` places the Pod in the host's PID namespace, allowing it to inspect all host and co-located container processes (and with `CAP_SYS_PTRACE`, even inject code into them)."
    },
    {
      id: "m2-q20",
      domain: "Kubernetes Threat Model",
      topic: "Malicious Code Execution",
      question: "What is 'cryptojacking' in the context of Kubernetes security?",
      options: [
        "Encrypting etcd with a custom KMS key",
        "An attacker deploying unauthorized containers (often via exposed APIs, kubelets, or compromised images) to mine cryptocurrency using cluster CPU/GPU resources",
        "Using TLS 1.3 for Ingress traffic",
        "Rotating ServiceAccount tokens too frequently"
      ],
      correct: 1,
      explanation: "Cryptojacking is one of the most common real-world Kubernetes attacks: attackers exploit misconfigured dashboards, exposed Kubelets, or vulnerable apps to run hidden mining workloads."
    },
    {
      id: "m2-q21",
      domain: "Kubernetes Threat Model",
      topic: "RBAC Escalation",
      question: "Which RBAC permission allows a user to grant themselves `cluster-admin` even if they do not currently hold it?",
      options: [
        "`get` on `pods`",
        "`escalate` or `bind` on `clusterroles` / `clusterrolebindings`",
        "`list` on `namespaces`",
        "`create` on `configmaps`"
      ],
      correct: 1,
      explanation: "Kubernetes normally prevents privilege escalation by disallowing users from creating/updating Roles with permissions they don't already have—unless they are explicitly granted the `escalate` verb on roles or `bind` verb on rolebindings."
    },
    {
      id: "m2-q22",
      domain: "Kubernetes Threat Model",
      topic: "Network Attackers",
      question: "If an attacker compromises a frontend Pod in namespace `web` and there are no NetworkPolicies, what can they typically reach?",
      options: [
        "Only other Pods in the `web` namespace",
        "Pods across all namespaces, cluster Services, and potentially control plane/metadata endpoints unless blocked",
        "Only external internet addresses",
        "Nothing, because Pods have no network access by default"
      ],
      correct: 1,
      explanation: "Without NetworkPolicies, Kubernetes clusters have a flat network where any Pod can connect to any other Pod IP or ClusterIP across namespaces, enabling easy lateral movement."
    },
    {
      id: "m2-q23",
      domain: "Kubernetes Threat Model",
      topic: "Persistence",
      question: "How might an attacker maintain persistence in a compromised Kubernetes cluster even if their initial malicious Pod is deleted?",
      options: [
        "By creating a CronJob, DaemonSet, or modifying a MutatingWebhookConfiguration",
        "By setting `readOnlyRootFilesystem: true`",
        "By running `kubectl version`",
        "By adding a `livenessProbe` to an existing Pod"
      ],
      correct: 0,
      explanation: "Attackers achieve persistence by creating controllers (`CronJob`, `DaemonSet`, `Deployment`), shadow `ClusterRoleBindings`, or malicious `MutatingWebhookConfigurations` that re-inject backdoors."
    },

    // 5. Platform Security (5 questions)
    {
      id: "m2-q24",
      domain: "Platform Security",
      topic: "Policy-as-Code Admission",
      question: "Which two popular CNCF/open-source policy engines use `ValidatingAdmissionWebhook` (or ValidatingAdmissionPolicy) to enforce custom security rules like 'all images must come from `registry.corp.internal`'?",
      options: [
        "Prometheus and Grafana",
        "OPA Gatekeeper and Kyverno",
        "CoreDNS and kube-proxy",
        "Helm and Kustomize"
      ],
      correct: 1,
      explanation: "OPA Gatekeeper (using Rego) and Kyverno (using YAML policies) are the two leading Kubernetes policy-as-code admission controllers."
    },
    {
      id: "m2-q25",
      domain: "Platform Security",
      topic: "ValidatingAdmissionPolicy",
      question: "What advantage does Kubernetes' native `ValidatingAdmissionPolicy` (using CEL - Common Expression Language) have over external admission webhooks?",
      options: [
        "It runs in-process inside `kube-apiserver`, avoiding external webhook network latency and availability failure modes",
        "It replaces RBAC completely",
        "It runs inside each worker node's container runtime",
        "It automatically fixes vulnerable code inside container images"
      ],
      correct: 0,
      explanation: "Native `ValidatingAdmissionPolicy` evaluates CEL expressions directly inside `kube-apiserver`, eliminating the operational overhead, TLS cert management, and network failure risks of external webhook servers."
    },
    {
      id: "m2-q26",
      domain: "Platform Security",
      topic: "PKI & Certificate Management",
      question: "Which CNCF project automates the issuance and renewal of TLS certificates inside Kubernetes (from Let's Encrypt, Vault, or internal CAs) for Ingress and services?",
      options: [
        "cert-manager",
        "Flannel",
        "KubeVirt",
        "Rook"
      ],
      correct: 0,
      explanation: "`cert-manager` is a CNCF project that manages X.509 certificate lifecycles as native Kubernetes resources (`Certificate`, `Issuer`, `ClusterIssuer`), automating issuance and renewal."
    },
    {
      id: "m2-q27",
      domain: "Platform Security",
      topic: "Vulnerability Scanning",
      question: "Where should container image vulnerability scanning be integrated for maximum effectiveness?",
      options: [
        "Only manually once a year on production nodes",
        "At multiple stages: in CI/CD pipelines before push, continuously in the container registry, and at admission/runtime",
        "Only inside the developer's browser",
        "Inside `kube-scheduler` during Pod placement"
      ],
      correct: 1,
      explanation: "Defense-in-depth scanning catches known CVEs early in CI/CD (shift-left), detects newly disclosed CVEs on stored images in the registry, and blocks non-compliant images at admission."
    },
    {
      id: "m2-q28",
      domain: "Platform Security",
      topic: "Ingress Security",
      question: "What is the primary security role of a Kubernetes `Ingress` controller configured with TLS?",
      options: [
        "Encrypting etcd key-value pairs",
        "Terminating external HTTPS/TLS traffic at the cluster edge, enforcing host/path routing, and optionally applying WAF or rate-limiting policies",
        "Preventing containers from calling `CAP_NET_RAW`",
        "Signing container images in CI"
      ],
      correct: 1,
      explanation: "Ingress controllers act as the HTTP/HTTPS reverse proxy at the edge of the cluster, terminating TLS, routing traffic, and often enforcing rate limits, auth, or WAF rules."
    },

    // 6. Compliance and Security Frameworks (2 questions)
    {
      id: "m2-q29",
      domain: "Compliance and Security Frameworks",
      topic: "STRIDE Threat Modeling",
      question: "In the STRIDE threat modeling framework, what does the 'E' stand for?",
      options: [
        "Encryption",
        "Elevation of Privilege",
        "Exfiltration",
        "Enumeration"
      ],
      correct: 1,
      explanation: "STRIDE stands for Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege."
    },
    {
      id: "m2-q30",
      domain: "Compliance and Security Frameworks",
      topic: "NSA/CISA Kubernetes Hardening Guide",
      question: "Which of the following is a core recommendation from the NSA/CISA Kubernetes Hardening Guidance?",
      options: [
        "Run all containers as root so logging works reliably",
        "Use non-root containers with immutable root filesystems, enforce NetworkPolicies, enable audit logging, and upgrade Kubernetes promptly",
        "Expose the Kubernetes Dashboard publicly without authentication",
        "Disable Pod Security Admission in production"
      ],
      correct: 1,
      explanation: "The NSA/CISA Kubernetes Hardening Guide emphasizes non-root containers, read-only root filesystems, Pod/network separation, RBAC least privilege, audit logging, and timely upgrades."
    }
  ]
});
