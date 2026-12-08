window.KCSA_MOCKS = window.KCSA_MOCKS || [];

window.KCSA_MOCKS.push({
  id: "mock-5",
  title: "Mock Exam 5: Identity, Policy & Network Deep Dive",
  subtitle: "30-question simulation covering OIDC, CSRs, NetworkPolicy edge cases, Kyverno/OPA, and workload identity.",
  durationMinutes: 45,
  passingScore: 75,
  questions: [
    // 1. Overview of Cloud Native Security (4 questions)
    {
      id: "m5-q1",
      domain: "Overview of Cloud Native Security",
      topic: "User Namespaces in Containers",
      question: "How do Linux User Namespaces (`hostUsers: false` in Kubernetes Pods) improve container security?",
      options: [
        "They disable all NetworkPolicies for the Pod",
        "They map UID 0 (root) inside the container to an unprivileged, non-zero UID on the host, mitigating host-root privilege escalation on container escape",
        "They allow containers to load arbitrary kernel modules",
        "They store user passwords in etcd in plaintext"
      ],
      correct: 1,
      explanation: "User namespaces remap container UIDs/GIDs to unprivileged host UIDs/GIDs. Even if a process is UID 0 inside the container, the host kernel sees it as an unprivileged user."
    },
    {
      id: "m5-q2",
      domain: "Overview of Cloud Native Security",
      topic: "4Cs - Cluster vs Cloud",
      question: "A security team configures AWS Security Groups / VPC firewalls to block public access to worker node SSH ports (22) and Kubelet ports (10250). Which layer of the 4Cs does this control primarily harden?",
      options: [
        "Code",
        "Container",
        "Cloud / Infrastructure",
        "Service Mesh"
      ],
      correct: 2,
      explanation: "VPC firewalls, security groups, and node network perimeter controls reside at the Cloud (or Corporate Data Center) layer of the 4Cs model."
    },
    {
      id: "m5-q3",
      domain: "Overview of Cloud Native Security",
      topic: "Multi-stage Builds",
      question: "Why are multi-stage `Dockerfile` builds a recommended security practice for container images?",
      options: [
        "They automatically deploy the image to Kubernetes",
        "They separate build-time compilers, SDKs, and package managers from the final runtime image, leaving only the compiled binary and minimal runtime dependencies",
        "They disable SELinux on the worker node",
        "They allow `privileged: true` to be omitted"
      ],
      correct: 1,
      explanation: "Multi-stage builds discard build tools (`gcc`, `go`, `npm`, `git`, build secrets) from the final stage, dramatically reducing image size, CVE count, and attacker post-exploitation tools."
    },
    {
      id: "m5-q4",
      domain: "Overview of Cloud Native Security",
      topic: "SELinux Labels",
      question: "In an SELinux-enabled Kubernetes cluster (e.g., RHEL/OpenShift/Fedora CoreOS), how does SELinux prevent a compromised container from reading another container's files on the same host?",
      options: [
        "By encrypting every file with a different AES key",
        "By assigning unique MCS (Multi-Category Security) context labels to each container process and its mounted files, blocking cross-label access even for UID 0",
        "By deleting `/etc/passwd` inside the container",
        "By blocking all TCP connections"
      ],
      correct: 1,
      explanation: "SELinux enforces Mandatory Access Control using labels (e.g., `svirt_lxc_net_t:s0:c123,c456`). A process can only access files matching its MCS categories."
    },

    // 2. Kubernetes Cluster Component Security (7 questions)
    {
      id: "m5-q5",
      domain: "Kubernetes Cluster Component Security",
      topic: "CertificateSigningRequests (CSR)",
      question: "When a user or node submits a `CertificateSigningRequest` (CSR) to `kube-apiserver` for a client certificate, what must happen before `kube-controller-manager` signs and issues the certificate?",
      options: [
        "The CSR is automatically signed immediately for any `system:admin` group request",
        "An authorized administrator (or automated controller) must explicitly approve the CSR (`kubectl certificate approve <name>`)",
        "The Pod must be restarted",
        "etcd must be put into maintenance mode"
      ],
      correct: 1,
      explanation: "Kubernetes CSRs require an explicit approval step (`certificates.k8s.io/v1` `approval` subresource) before the controller-manager signs the certificate with the cluster CA."
    },
    {
      id: "m5-q6",
      domain: "Kubernetes Cluster Component Security",
      topic: "OIDC Authentication",
      question: "When configuring `kube-apiserver` with an OIDC identity provider (`--oidc-issuer-url`, `--oidc-client-id`), how does `kube-apiserver` verify incoming `Authorization: Bearer <token>` JWTs?",
      options: [
        "It forwards the user's password to the OIDC provider on every `kubectl` call",
        "It validates the JWT signature offline using the OIDC provider's public JWKS keys and checks `iss`, `aud`, and `exp` claims",
        "It stores all user passwords inside etcd",
        "It uses `kube-proxy` to verify the JWT"
      ],
      correct: 1,
      explanation: "`kube-apiserver` fetches the OIDC provider's public signing keys (JWKS) from the discovery endpoint and cryptographically verifies JWT signatures, issuer, audience, and expiration locally."
    },
    {
      id: "m5-q7",
      domain: "Kubernetes Cluster Component Security",
      topic: "kube-apiserver Request Timeout & Rate Limiting",
      question: "Which Kubernetes API server feature protects the control plane from being overwhelmed by expensive or bursty client requests (Denial of Service)?",
      options: [
        "API Priority and Fairness (APF) (`FlowSchema` and `PriorityLevelConfiguration`)",
        "PodDisruptionBudget",
        "HorizontalPodAutoscaler",
        "EmptyDir"
      ],
      correct: 0,
      explanation: "API Priority and Fairness (APF) classifies incoming requests into `FlowSchemas` and queues/throttles them via `PriorityLevelConfigurations`, ensuring critical system requests aren't starved by noisy clients."
    },
    {
      id: "m5-q8",
      domain: "Kubernetes Cluster Component Security",
      topic: "Container Runtime Socket",
      question: "On a worker node running `containerd`, what file permissions and ownership should `/run/containerd/containerd.sock` have?",
      options: [
        "`0777` (world-readable and world-writable)",
        "Restricted to `root` (e.g., `0660` owned by `root:root`) so unprivileged local processes or Pods cannot talk to the runtime daemon",
        "`0644` owned by `nobody`",
        "Mounted into every Pod by default"
      ],
      correct: 1,
      explanation: "Anyone with write access to the containerd socket can launch privileged containers and escape to host root. It must be strictly owned by `root` with restrictive permissions."
    },
    {
      id: "m5-q9",
      domain: "Kubernetes Cluster Component Security",
      topic: "etcd Backup Security",
      question: "Why must `etcd` snapshot backups (`etcdctl snapshot save`) be encrypted and access-controlled with the same rigor as the live cluster?",
      options: [
        "Because snapshots contain the entire cluster state, including all Secrets, ServiceAccount keys, and RBAC configurations",
        "Because snapshots contain the Linux kernel source code",
        "Because snapshots automatically grant `cluster-admin` to anyone who downloads them",
        "Because `etcdctl` cannot compress backups"
      ],
      correct: 0,
      explanation: "An etcd snapshot contains every Kubernetes object in the cluster. If Secrets weren't encrypted at rest with an external KMS, an attacker who steals a snapshot can read all Secrets offline."
    },
    {
      id: "m5-q10",
      domain: "Kubernetes Cluster Component Security",
      topic: "Kubelet Streaming Proxy",
      question: "What risk does Kubelet's streaming endpoint (used for `kubectl exec`, `attach`, and `port-forward`) present if Kubelet's network port `10250` is exposed without authentication/authorization?",
      options: [
        "Attackers can connect directly to port `10250` on the node IP and execute commands inside any Pod on that node, bypassing `kube-apiserver`",
        "Attackers can only view CPU graphs",
        "Attackers can modify CoreDNS zones",
        "No risk, because port 10250 only serves static HTML"
      ],
      correct: 0,
      explanation: "Historically, unauthenticated Kubelet port 10250 allowed attackers to invoke `/run` or `/exec` directly against containers on the node without touching the API server."
    },
    {
      id: "m5-q11",
      domain: "Kubernetes Cluster Component Security",
      topic: "CoreDNS Security",
      question: "Why is `CoreDNS` a sensitive component in the Kubernetes cluster networking plane?",
      options: [
        "It stores all container images",
        "It resolves all internal Service names; compromising CoreDNS or poisoning DNS responses can redirect internal Pod traffic to attacker-controlled endpoints",
        "It enforces Pod Security Standards",
        "It signs ServiceAccount JWTs"
      ],
      correct: 1,
      explanation: "CoreDNS handles cluster-wide service discovery. Securing CoreDNS ConfigMaps, RBAC, and network access prevents DNS hijacking or amplification attacks."
    },

    // 3. Kubernetes Security Fundamentals (7 questions)
    {
      id: "m5-q12",
      domain: "Kubernetes Security Fundamentals",
      topic: "NetworkPolicy ipBlock",
      question: "In a `NetworkPolicy` egress rule, what is the purpose of `ipBlock.except` (e.g., `cidr: 0.0.0.0/0`, `except: [169.254.169.254/32, 10.0.0.0/8]`)?",
      options: [
        "It blocks DNS resolution",
        "It allows internet egress while explicitly excluding sensitive internal ranges such as cloud metadata IPs (`169.254.169.254/32`) and private RFC1918 networks",
        "It encrypts traffic to `169.254.169.254`",
        "It assigns a public IP to the Pod"
      ],
      correct: 1,
      explanation: "Using `ipBlock` with `except` is a common pattern to grant outbound internet access while preventing Pods from reaching internal VPC subnets or the cloud Instance Metadata Service."
    },
    {
      id: "m5-q13",
      domain: "Kubernetes Security Fundamentals",
      topic: "PSA Version Pinning",
      question: "What is the purpose of setting `pod-security.kubernetes.io/enforce-version: v1.30` alongside `enforce: restricted` on a namespace?",
      options: [
        "It downgrades the Kubernetes control plane to v1.30",
        "It pins the Pod Security Standard rules to a specific Kubernetes version so future cluster upgrades don't unexpectedly break existing workloads with newly added restrictions",
        "It disables Pod Security Admission for 30 days",
        "It sets the container image tag to `v1.30`"
      ],
      correct: 1,
      explanation: "Pinning `enforce-version` locks PSA evaluation to that release's PSS definition (default is `latest`), giving teams predictable behavior across cluster upgrades."
    },
    {
      id: "m5-q14",
      domain: "Kubernetes Security Fundamentals",
      topic: "RBAC resourceNames",
      question: "How can you restrict a `Role` so that a Pod can `get` only a single specific Secret named `db-creds` rather than every Secret in the namespace?",
      options: [
        "Set `verbs: [\"get-one\"]`",
        "Add `resourceNames: [\"db-creds\"]` to the Role rule",
        "Use a `ClusterRoleBinding`",
        "Set `secretName: db-creds` in the Pod's `metadata.labels`"
      ],
      correct: 1,
      explanation: "The `resourceNames` field in an RBAC `Role` or `ClusterRole` restricts the rule to only the named object(s). Note that `list` and `watch` cannot be meaningfully scoped by `resourceNames` for hiding other objects, so only grant `get`/`update`/`patch`."
    },
    {
      id: "m5-q15",
      domain: "Kubernetes Security Fundamentals",
      topic: "fsGroup & Volume Permissions",
      question: "When a non-root container (`runAsUser: 1000`) mounts a `PersistentVolume`, how do you ensure the container can write to the volume without running as root?",
      options: [
        "Set `privileged: true`",
        "Set `fsGroup: 2000` (and optionally `fsGroupChangePolicy: OnRootMismatch`) in the Pod's `spec.securityContext`",
        "Run `chmod 777 /` in an initContainer as root",
        "Disable `readOnlyRootFilesystem`"
      ],
      correct: 1,
      explanation: "`fsGroup` tells the Kubelet to make the mounted volume owned by that supplemental GID so non-root processes in that group can read/write it safely."
    },
    {
      id: "m5-q16",
      domain: "Kubernetes Security Fundamentals",
      topic: "Immutable Secrets & ConfigMaps",
      question: "What are the security and operational benefits of setting `immutable: true` on a Kubernetes `Secret` or `ConfigMap`?",
      options: [
        "It prevents accidental or unauthorized modification of the Secret's data after creation and reduces API server watch load from Kubelets",
        "It automatically encrypts the Secret with RSA-4096",
        "It prevents `cluster-admin` from reading the Secret",
        "It makes the Secret visible across all namespaces"
      ],
      correct: 0,
      explanation: "Marking a Secret/ConfigMap `immutable: true` guarantees its contents cannot be tampered with in-place (it must be deleted and recreated to change) and stops Kubelets from polling/watching it for updates."
    },
    {
      id: "m5-q17",
      domain: "Kubernetes Security Fundamentals",
      topic: "RBAC Least Privilege - Verbs",
      question: "Why is granting `patch` or `update` on `deployments` in a namespace nearly equivalent to granting `create` on `pods`?",
      options: [
        "Because Deployments cannot be patched",
        "Because a user who can modify a Deployment's `spec.template` can inject a new container image, `serviceAccountName`, or command and trigger a rollout",
        "Because `patch` on Deployments grants `etcd` root access",
        "Because Deployments bypass `NetworkPolicy`"
      ],
      correct: 1,
      explanation: "Any permission to create or mutate workload controllers (`Deployment`, `DaemonSet`, `StatefulSet`, `CronJob`, `Job`) allows arbitrary Pod execution within the constraints of the namespace's PSA/admission policies."
    },
    {
      id: "m5-q18",
      domain: "Kubernetes Security Fundamentals",
      topic: "Audit Policy Stages",
      question: "In a Kubernetes `AuditPolicy`, which stage is emitted as soon as `kube-apiserver` receives a request—before the request is even processed or completed?",
      options: [
        "RequestReceived",
        "ResponseComplete",
        "ResponseStarted",
        "Panic"
      ],
      correct: 0,
      explanation: "The four audit stages are `RequestReceived`, `ResponseStarted` (for long-running watches), `ResponseComplete`, and `Panic`. `omitStages` is often used to skip `RequestReceived` to halve log volume."
    },

    // 4. Kubernetes Threat Model (5 questions)
    {
      id: "m5-q19",
      domain: "Kubernetes Threat Model",
      topic: "hostNetwork Exposure",
      question: "What security risk is introduced when a Pod is configured with `hostNetwork: true`?",
      options: [
        "The Pod shares the node's network namespace, allowing it to bind to host ports, sniff node-local traffic (including unencrypted Pod traffic on the host interface), and bypass Pod-level NetworkPolicies",
        "The Pod loses all network connectivity",
        "The Pod cannot resolve CoreDNS",
        "The Pod automatically gets a public cloud LoadBalancer"
      ],
      correct: 0,
      explanation: "`hostNetwork: true` puts the Pod directly on the host's network stack, bypassing CNI Pod isolation and exposing host loopback/node interfaces."
    },
    {
      id: "m5-q20",
      domain: "Kubernetes Threat Model",
      topic: "Dependency Confusion / Typosquatting",
      question: "A CI pipeline builds a container image using `pip install` or `npm install` without pinning a private registry or lockfile hashes, and an attacker publishes a malicious higher-version package with the same name to the public registry. What is this attack called?",
      options: [
        "ARP Spoofing",
        "Dependency Confusion",
        "CSRF",
        "Slowloris DoS"
      ],
      correct: 1,
      explanation: "Dependency confusion exploits package managers that resolve internal package names against public registries when not scoped or pinned to a private registry/lockfile."
    },
    {
      id: "m5-q21",
      domain: "Kubernetes Threat Model",
      topic: "Token Theft & Replay",
      question: "If an application has a Server-Side Request Forgery (SSRF) vulnerability inside a Pod, which two sensitive targets are commonly targeted by attackers?",
      options: [
        "The cloud Instance Metadata Service (`169.254.169.254`) and internal unauthenticated cluster services/dashboards",
        "The developer's laptop keyboard",
        "The BIOS firmware of the cloud hypervisor",
        "GitHub's public homepage"
      ],
      correct: 0,
      explanation: "SSRF inside a Pod lets an attacker make HTTP requests from the Pod's network context—frequently targeting cloud IMDS for IAM credentials or internal cluster services."
    },
    {
      id: "m5-q22",
      domain: "Kubernetes Threat Model",
      topic: "Shared Kernel / Dirty Pipe / Kernel CVEs",
      question: "Why do kernel vulnerabilities (like Dirty COW or Dirty Pipe) affect standard Kubernetes containers even when `runAsNonRoot: true` is set?",
      options: [
        "Because `runAsNonRoot` disables cgroups",
        "Because all standard containers on a worker node share the same underlying Linux kernel; a kernel exploit from inside a container can compromise the host and all co-located Pods",
        "Because `kube-apiserver` runs inside every container",
        "Because containers do not use Linux syscalls"
      ],
      correct: 1,
      explanation: "Standard containers share the host kernel. Mitigations include timely node OS patching, `seccomp` (blocking risky syscalls), dropping capabilities, and sandboxed runtimes (gVisor/Kata) for untrusted workloads."
    },
    {
      id: "m5-q23",
      domain: "Kubernetes Threat Model",
      topic: "Over-privileged Operators / CRDs",
      question: "Why should cluster administrators carefully audit third-party Kubernetes Operators before installing them?",
      options: [
        "Operators often request broad `ClusterRole` permissions (sometimes including `secrets`, `pods/exec`, or `*`) across all namespaces",
        "Operators cannot run in `kube-system`",
        "Operators disable TLS on Ingress",
        "Operators automatically delete `NetworkPolicies`"
      ],
      correct: 0,
      explanation: "Many Helm charts/Operators request cluster-wide permissions by default. Auditing and scoping them to specific namespaces or minimal verbs reduces blast radius if the Operator is compromised."
    },

    // 5. Platform Security (5 questions)
    {
      id: "m5-q24",
      domain: "Platform Security",
      topic: "Kyverno Policy Types",
      question: "Unlike `ValidatingAdmissionPolicy`, which three actions can a Kyverno `ClusterPolicy` perform on Kubernetes resources?",
      options: [
        "Compile, Link, and Execute",
        "Validate, Mutate, and Generate (e.g., automatically generating a default NetworkPolicy when a new Namespace is created)",
        "Encrypt, Compress, and Route",
        "Schedule, Evict, and Drain"
      ],
      correct: 1,
      explanation: "Kyverno supports Validate (allow/deny/audit), Mutate (inject defaults like labels or securityContext), and Generate (create companion resources like NetworkPolicies or ResourceQuotas on namespace creation)."
    },
    {
      id: "m5-q25",
      domain: "Platform Security",
      topic: "OPA Gatekeeper",
      question: "In OPA Gatekeeper, what is the relationship between a `ConstraintTemplate` and a `Constraint`?",
      options: [
        "A `ConstraintTemplate` defines the reusable Rego policy logic and input schema; a `Constraint` instantiates that template with specific parameters and target resource matchers",
        "A `Constraint` writes Rego code; a `ConstraintTemplate` deletes Pods",
        "They are both synonyms for `NetworkPolicy`",
        "`ConstraintTemplate` is only used for etcd encryption"
      ],
      correct: 0,
      explanation: "Gatekeeper separates policy logic (`ConstraintTemplate` containing Rego) from policy configuration (`Constraint` specifying parameters, enforcementAction `deny`/`dryrun`, and matched kinds/namespaces)."
    },
    {
      id: "m5-q26",
      domain: "Platform Security",
      topic: "Sigstore Rekor",
      question: "What role does `Rekor` play in the Sigstore ecosystem (alongside `Cosign` and `Fulcio`)?",
      options: [
        "It is an immutable, tamper-resistant transparency log that records signed artifact metadata and timestamps",
        "It is a CNI plugin for Kubernetes",
        "It is a container runtime replacement for containerd",
        "It is a Kubernetes Ingress controller"
      ],
      correct: 0,
      explanation: "In Sigstore, Fulcio is the root CA issuing short-lived OIDC-bound code-signing certs, Cosign performs signing/verification, and Rekor is the append-only transparency log providing public verifiability."
    },
    {
      id: "m5-q27",
      domain: "Platform Security",
      topic: "Cloud Workload Identity",
      question: "How do mechanisms like AWS IAM Roles for Service Accounts (IRSA) or GCP Workload Identity work securely without storing static cloud API keys in Kubernetes Secrets?",
      options: [
        "They grant `AdministratorAccess` to every Pod",
        "Pods use a projected Kubernetes ServiceAccount OIDC JWT token to exchange for short-lived cloud IAM credentials scoped to that specific ServiceAccount",
        "They store AWS secret keys in ConfigMaps",
        "They disable IAM authentication"
      ],
      correct: 1,
      explanation: "Workload Identity / IRSA federates the cluster's OIDC issuer with the cloud IAM provider, letting Pods exchange their projected ServiceAccount JWT for temporary, least-privilege cloud tokens."
    },
    {
      id: "m5-q28",
      domain: "Platform Security",
      topic: "Gateway API Security",
      question: "In the Kubernetes Gateway API (the evolution of `Ingress`), how is TLS certificate ownership separated between platform operators and application teams?",
      options: [
        "TLS listeners and `certificateRefs` can be managed by platform admins on the `Gateway` resource, while app teams manage routing via `HTTPRoute` (with `ReferenceGrant` controlling cross-namespace Secret references)",
        "Application teams must edit `kube-apiserver` flags",
        "Gateway API does not support TLS",
        "All Secrets must be placed in the `default` namespace"
      ],
      correct: 0,
      explanation: "Gateway API provides role-oriented resources (`GatewayClass`, `Gateway`, `HTTPRoute`) and `ReferenceGrant` to enforce explicit cross-namespace boundaries for TLS Secrets and backend Services."
    },

    // 6. Compliance and Security Frameworks (2 questions)
    {
      id: "m5-q29",
      domain: "Compliance and Security Frameworks",
      topic: "SBOM Standards",
      question: "Which two open industry standards are most widely used for formatting a Software Bill of Materials (SBOM)?",
      options: [
        "SPDX and CycloneDX",
        "YAML and TOML",
        "DNS and BGP",
        "HTTP and gRPC"
      ],
      correct: 0,
      explanation: "SPDX (Linux Foundation / ISO standard) and CycloneDX (OWASP standard) are the two primary machine-readable SBOM formats."
    },
    {
      id: "m5-q30",
      domain: "Compliance and Security Frameworks",
      topic: "VEX (Vulnerability Exploitability eXchange)",
      question: "What problem does VEX (Vulnerability Exploitability eXchange) solve when managing container CVEs?",
      options: [
        "It automatically patches Linux kernels",
        "It allows software producers/security teams to formally attest whether a known CVE present in an SBOM is actually exploitable ('affected' vs 'not_affected') in that specific product, reducing alert fatigue",
        "It replaces TLS certificates",
        "It disables vulnerability scanners in CI"
      ],
      correct: 1,
      explanation: "Scanners often report hundreds of CVEs in unused libraries. VEX documents provide machine-readable exploitability status (`not_affected`, `affected`, `fixed`, `under_investigation`) to prioritize real risk."
    }
  ]
});
