window.KCSA_MOCKS = window.KCSA_MOCKS || [];

window.KCSA_MOCKS.push({
  id: "mock-4",
  title: "Mock Exam 4: Scenarios & Troubleshooting Deep Dive",
  subtitle: "30-question applied simulation with YAML/kubectl scenarios, RBAC debugging, and incident response.",
  durationMinutes: 45,
  passingScore: 75,
  questions: [
    // 1. Overview of Cloud Native Security (4 questions)
    {
      id: "m4-q1",
      domain: "Overview of Cloud Native Security",
      topic: "Defense in Depth",
      question: "A team enforces `NetworkPolicy` to block unauthorized lateral traffic, sets `runAsNonRoot: true`, and scans images in CI. Which security principle are they applying?",
      options: [
        "Security through obscurity",
        "Defense in Depth (layered security controls across multiple layers)",
        "Single point of failure",
        "Implicit trust"
      ],
      correct: 1,
      explanation: "Defense in Depth layers independent controls (CI scanning, Pod hardening, network segmentation, RBAC) so that if one layer is bypassed, others still limit the blast radius."
    },
    {
      id: "m4-q2",
      domain: "Overview of Cloud Native Security",
      topic: "Linux Capabilities",
      question: "When hardening a container's `securityContext.capabilities`, what is the recommended best practice?",
      options: [
        "Add `NET_ADMIN` to all containers by default",
        "Drop `ALL` capabilities (`drop: [\"ALL\"]`) and only add back the specific minimal capabilities required (if any)",
        "Leave all default runtime capabilities enabled",
        "Only drop `CAP_KILL`"
      ],
      correct: 1,
      explanation: "Dropping `ALL` capabilities removes even the default set of Linux capabilities (like `CAP_NET_RAW`), and adding back only what is strictly needed (e.g., `NET_BIND_SERVICE`) enforces least privilege."
    },
    {
      id: "m4-q3",
      domain: "Overview of Cloud Native Security",
      topic: "Container Image Hygiene",
      question: "Why should secrets (API keys, private TLS keys, passwords) NEVER be passed via `ENV` or `COPY` instructions in a `Dockerfile`?",
      options: [
        "Dockerfiles cannot parse strings longer than 32 characters",
        "Image layers are cached and readable by anyone who can pull or inspect the image (`docker history` / `crane`), even if deleted in a later `RUN` layer",
        "Kubernetes rejects images that contain environment variables",
        "Secrets in Dockerfiles break CoreDNS"
      ],
      correct: 1,
      explanation: "Container images are composed of immutable layers. Any secret baked into an image layer persists in the layer history even if a subsequent `RUN rm` command deletes it."
    },
    {
      id: "m4-q4",
      domain: "Overview of Cloud Native Security",
      topic: "Zero Trust Networking",
      question: "In a Zero Trust cloud-native architecture, how should traffic between internal microservices inside the same cluster be treated?",
      options: [
        "Automatically trusted because it is inside the VPC",
        "Authenticated, encrypted (mTLS), and explicitly authorized per service identity rather than trusted by network location",
        "Routed over unencrypted HTTP to save CPU",
        "Allowed from any namespace without policy"
      ],
      correct: 1,
      explanation: "Zero Trust assumes the network may already be compromised ('never trust, always verify'), requiring workload identity, mTLS, and explicit authorization even for east-west traffic."
    },

    // 2. Kubernetes Cluster Component Security (7 questions)
    {
      id: "m4-q5",
      domain: "Kubernetes Cluster Component Security",
      topic: "kubectl auth can-i",
      question: "Which command lets an administrator quickly verify whether a ServiceAccount named `ci-bot` in namespace `deploy` is allowed to create Deployments?",
      options: [
        "`kubectl get rbac ci-bot -n deploy`",
        "`kubectl auth can-i create deployments --as=system:serviceaccount:deploy:ci-bot -n deploy`",
        "`kubectl describe sa ci-bot --check-perms`",
        "`kubectl verify role ci-bot`"
      ],
      correct: 1,
      explanation: "`kubectl auth can-i <verb> <resource> --as=system:serviceaccount:<ns>:<name> -n <ns>` queries the API server's SubjectAccessReview API to test exact effective RBAC permissions."
    },
    {
      id: "m4-q6",
      domain: "Kubernetes Cluster Component Security",
      topic: "Kubelet Webhook Auth",
      question: "When Kubelet is configured with `authorization.mode: Webhook`, what does Kubelet do when it receives an HTTPS request on port 10250?",
      options: [
        "It allows the request if the client IP is in `10.0.0.0/8`",
        "It sends a `SubjectAccessReview` request to `kube-apiserver` to verify the caller is authorized",
        "It checks a local `/etc/kubelet-users.txt` file",
        "It forwards the request to CoreDNS"
      ],
      correct: 1,
      explanation: "With `authorization.mode: Webhook`, Kubelet delegates authorization decisions to `kube-apiserver` via `SubjectAccessReview`, ensuring RBAC controls who can access Kubelet endpoints."
    },
    {
      id: "m4-q7",
      domain: "Kubernetes Cluster Component Security",
      topic: "etcd Encryption Providers",
      question: "In an `EncryptionConfiguration` manifest, why does the order of `providers` under a resource matter?",
      options: [
        "All providers are used simultaneously to encrypt the same Secret 3 times",
        "The first provider in the list is used to encrypt new writes, while all listed providers are tried in order when decrypting existing data (enabling key rotation or `identity` fallback)",
        "Only the last provider in the list is active",
        "The order is alphabetical and ignored by kube-apiserver"
      ],
      correct: 1,
      explanation: "`kube-apiserver` encrypts new objects using the first provider in the list, and decrypts using whichever provider matches the stored prefix—making provider ordering essential during key rotation."
    },
    {
      id: "m4-q8",
      domain: "Kubernetes Cluster Component Security",
      topic: "KMS v2 Encryption",
      question: "What is the main advantage of using a `kms` (Key Management Service) provider over a static `aescbc` key stored in the `EncryptionConfiguration` file on the control plane?",
      options: [
        "Static `aescbc` keys do not encrypt Secrets",
        "With KMS, the Key Encryption Key (KEK) stays in an external Cloud KMS/HSM rather than sitting in plaintext on the control plane filesystem",
        "KMS disables the need for TLS on etcd",
        "KMS stores Secrets in ConfigMaps instead of etcd"
      ],
      correct: 1,
      explanation: "With static keys (`aescbc`/`aesgcm`), the encryption key sits in a file on the control plane node. KMS (v2) envelope encryption keeps the root KEK inside an external KMS/HSM."
    },
    {
      id: "m4-q9",
      domain: "Kubernetes Cluster Component Security",
      topic: "kube-apiserver Insecure Port",
      question: "In modern Kubernetes versions (and CIS Benchmarks), why was `--insecure-port` deprecated and removed?",
      options: [
        "It served the Kubernetes API over plain HTTP without authentication, authorization, or TLS",
        "It only worked on IPv6",
        "It slowed down `kube-scheduler`",
        "It conflicted with port 443"
      ],
      correct: 0,
      explanation: "The legacy `--insecure-port` (8080) bypassed TLS, authentication, and authorization completely, creating a severe risk if accidentally bound to a non-loopback interface."
    },
    {
      id: "m4-q10",
      domain: "Kubernetes Cluster Component Security",
      topic: "Controller Manager & Scheduler",
      question: "Which control plane component runs the Node Controller, Replication Controller, Endpoints/EndpointSlice Controller, and ServiceAccount Token Controller?",
      options: [
        "kube-scheduler",
        "kube-controller-manager",
        "kube-proxy",
        "containerd"
      ],
      correct: 1,
      explanation: "`kube-controller-manager` packages the core control loops that watch cluster state via `kube-apiserver` and drive current state toward desired state."
    },
    {
      id: "m4-q11",
      domain: "Kubernetes Cluster Component Security",
      topic: "Static Pods",
      question: "On a `kubeadm`-bootstrapped control plane node, how are `kube-apiserver`, `kube-scheduler`, and `kube-controller-manager` typically run?",
      options: [
        "As Deployments managed by `kube-scheduler`",
        "As Static Pods managed directly by the control-plane Kubelet reading manifests from `/etc/kubernetes/manifests`",
        "As CronJobs in the `default` namespace",
        "Inside Docker Desktop on developer laptops"
      ],
      correct: 1,
      explanation: "Control plane components in `kubeadm` clusters run as Static Pods defined in `/etc/kubernetes/manifests`. Kubelet watches that directory and restarts them automatically—so securing file permissions on that directory is critical."
    },

    // 3. Kubernetes Security Fundamentals (7 questions)
    {
      id: "m4-q12",
      domain: "Kubernetes Security Fundamentals",
      topic: "PSA Enforcement Behavior",
      question: "A namespace has `pod-security.kubernetes.io/enforce: restricted`. A Deployment is created whose Pod template omits `runAsNonRoot: true`. What happens?",
      options: [
        "The Deployment is rejected immediately",
        "The Deployment object is accepted, but its ReplicaSet fails to create Pods because Pod Security Admission blocks the non-compliant Pod creation",
        "PSA automatically mutates the Pod to add `runAsNonRoot: true`",
        "The Pod runs as root and logs a warning"
      ],
      correct: 1,
      explanation: "Pod Security Admission validates Pod creation (and optionally warns/audits on Pod-template controllers like Deployments), and does NOT mutate objects. So the Deployment may be created with a warning, while the ReplicaSet's Pod creation is blocked."
    },
    {
      id: "m4-q13",
      domain: "Kubernetes Security Fundamentals",
      topic: "RBAC RoleBinding Scope",
      question: "If you create a `RoleBinding` in namespace `app-a` that references a `ClusterRole` named `view`, what permissions does the bound user receive?",
      options: [
        "Read-only access across ALL namespaces in the cluster",
        "Read-only access ONLY within namespace `app-a`",
        "Admin access in `app-a`",
        "Invalid configuration: a RoleBinding cannot reference a ClusterRole"
      ],
      correct: 1,
      explanation: "A `RoleBinding` referencing a `ClusterRole` is a standard pattern to reuse common role definitions (like `view` or `edit`) while scoping the granted permissions strictly to the RoleBinding's namespace."
    },
    {
      id: "m4-q14",
      domain: "Kubernetes Security Fundamentals",
      topic: "NetworkPolicy Selectors",
      question: "In a `NetworkPolicy` ingress rule, what is the difference between listing `namespaceSelector` and `podSelector` as two separate array items under `from:` versus inside the SAME array item?",
      options: [
        "There is no difference",
        "Two separate `-` items are OR'd (all Pods in matching namespaces OR matching Pods in the policy's namespace); inside one `-` item they are AND'd (matching Pods inside matching namespaces)",
        "Separate items are AND'd; same item is OR'd",
        "`namespaceSelector` is ignored when `podSelector` is present"
      ],
      correct: 1,
      explanation: "This is a classic Kubernetes networking gotcha: separate list items (`- namespaceSelector` and `- podSelector`) create a logical OR, whereas putting both under a single `-` item creates a logical AND."
    },
    {
      id: "m4-q15",
      domain: "Kubernetes Security Fundamentals",
      topic: "Secret Types & Encryption",
      question: "A developer commits a Kubernetes `Secret` YAML file (with `data:` base64-encoded) to a private Git repository. Why is this still a security risk?",
      options: [
        "Base64 is an encoding, not encryption—anyone with read access to the Git repo can trivially decode the secret values with `base64 -d`",
        "Kubernetes rejects base64-encoded Secrets",
        "Git automatically deletes files named `secret.yaml`",
        "Base64 doubles the key length, breaking TLS"
      ],
      correct: 0,
      explanation: "Base64 is trivially reversible. Secrets should never be stored in plaintext/base64 in Git; use tools like Sealed Secrets, SOPS, or External Secrets Operator instead."
    },
    {
      id: "m4-q16",
      domain: "Kubernetes Security Fundamentals",
      topic: "SecurityContext Precedence",
      question: "If `runAsUser: 1000` is set at the Pod `spec.securityContext` level, and `runAsUser: 2000` is set on a specific container's `securityContext`, which UID does that container run as?",
      options: [
        "UID 1000",
        "UID 2000 (container-level `securityContext` overrides Pod-level settings)",
        "UID 0 (root)",
        "Kubernetes rejects the Pod as ambiguous"
      ],
      correct: 1,
      explanation: "Pod-level `securityContext` sets defaults for all containers in the Pod, while container-level `securityContext` overrides overlapping fields for that specific container."
    },
    {
      id: "m4-q17",
      domain: "Kubernetes Security Fundamentals",
      topic: "Audit Log Backends",
      question: "Which two audit backends does `kube-apiserver` natively support for writing Kubernetes audit events?",
      options: [
        "Log backend (writes JSON events to a file on disk) and Webhook backend (sends JSON events to an external HTTP API)",
        "etcd backend and CoreDNS backend",
        "ConfigMap backend and Secret backend",
        "SQLite backend and FTP backend"
      ],
      correct: 0,
      explanation: "`kube-apiserver` supports the `log` backend (`--audit-log-path`) and the `webhook` backend (`--audit-webhook-config-file`) for shipping events to SIEMs or tools like Falco."
    },
    {
      id: "m4-q18",
      domain: "Kubernetes Security Fundamentals",
      topic: "ServiceAccount Token Projection",
      question: "When a Pod needs to authenticate to an external service (like Vault or AWS STS) using a projected ServiceAccount token, why should it specify a custom `audience` in the `serviceAccountToken` projected volume?",
      options: [
        "To make the token valid forever",
        "To prevent token replay: a token scoped to `audience: vault` cannot be used to authenticate to `kube-apiserver` (and vice versa)",
        "To bypass TLS certificate verification",
        "To grant `cluster-admin` to the Pod"
      ],
      correct: 1,
      explanation: "Audience-bound projected tokens ensure that even if an external service is compromised and leaks the JWT, that token cannot be replayed against the Kubernetes API server."
    },

    // 4. Kubernetes Threat Model (5 questions)
    {
      id: "m4-q19",
      domain: "Kubernetes Threat Model",
      topic: "Compromised Pod Triage",
      question: "Falco alerts that an unexpected `sh` process spawned inside a production `nginx` Pod and ran `curl` to an external IP. What is a safe first containment step in Kubernetes that preserves forensic evidence?",
      options: [
        "Immediately delete the entire cluster",
        "Isolate the Pod using a deny-all `NetworkPolicy` (by adding an isolation label) and capture logs/container state before terminating or replacing it",
        "Grant the Pod `cluster-admin` to inspect it",
        "Restart `kube-apiserver`"
      ],
      correct: 1,
      explanation: "Applying a quarantine `NetworkPolicy` cuts off C2/exfiltration while keeping the Pod alive briefly if needed for forensic inspection (memory/logs) before deleting it and patching the root cause."
    },
    {
      id: "m4-q20",
      domain: "Kubernetes Threat Model",
      topic: "Shadow API / Unauthenticated Dashboard",
      question: "Historically, why were many public Kubernetes clusters compromised via the Kubernetes Dashboard?",
      options: [
        "The Dashboard requires hardware security keys",
        "Administrators exposed the Dashboard publicly (via NodePort/LoadBalancer) and bound its ServiceAccount to `cluster-admin` with `--enable-skip-login`",
        "The Dashboard runs on etcd port 2379",
        "The Dashboard disables Linux namespaces"
      ],
      correct: 1,
      explanation: "Exposing an administrative UI with overly broad RBAC (`cluster-admin`) and weak/skipped authentication gives external attackers immediate full cluster control."
    },
    {
      id: "m4-q21",
      domain: "Kubernetes Threat Model",
      topic: "DNS Spoofing / ARP Spoofing",
      question: "Why does `CAP_NET_RAW` pose a threat in multi-tenant Kubernetes clusters?",
      options: [
        "It allows a container to craft raw network packets, enabling potential ARP/NDP spoofing or network sniffing within shared L2 segments",
        "It allows a container to read `/etc/shadow` on the host",
        "It grants write access to etcd",
        "It disables `kube-scheduler`"
      ],
      correct: 0,
      explanation: "`CAP_NET_RAW` allows opening raw sockets and crafting arbitrary packets (used by tools like `ping` or packet-spoofing utilities), which is why CIS and Restricted PSS recommend dropping it."
    },
    {
      id: "m4-q22",
      domain: "Kubernetes Threat Model",
      topic: "Resource Exhaustion (Fork Bomb)",
      question: "How can a cluster administrator limit the maximum number of processes (PIDs) a container can spawn to mitigate fork-bomb Denial of Service attacks on a node?",
      options: [
        "Set `PodPidsLimit` in the Kubelet configuration",
        "Set `readOnlyRootFilesystem: true`",
        "Create a `NetworkPolicy` blocking port 22",
        "Disable `kube-proxy`"
      ],
      correct: 0,
      explanation: "Kubelet's `podPidsLimit` (using the Linux `pids` cgroup) caps the number of processes/threads a Pod can create, preventing a single Pod from exhausting the node's process table."
    },
    {
      id: "m4-q23",
      domain: "Kubernetes Threat Model",
      topic: "Malicious Admission Webhook",
      question: "Why is `create`/`update` permission on `mutatingwebhookconfigurations` considered cluster-admin equivalent?",
      options: [
        "A malicious MutatingWebhookConfiguration can intercept every Pod or Secret creation across the cluster, exfiltrating Secrets or injecting backdoor sidecar containers",
        "It only affects the `default` namespace",
        "It only modifies ConfigMaps",
        "It cannot intercept Pod objects"
      ],
      correct: 0,
      explanation: "Admission webhooks operate cluster-wide. A rogue webhook can read sensitive objects (including Secrets) sent in `AdmissionReview` requests or silently inject malicious init/sidecar containers into new Pods."
    },

    // 5. Platform Security (5 questions)
    {
      id: "m4-q24",
      domain: "Platform Security",
      topic: "Service Mesh Authorization",
      question: "Beyond encrypting traffic with mTLS, what additional security control can a service mesh `AuthorizationPolicy` (L7) enforce that standard Kubernetes `NetworkPolicy` (L3/L4) cannot?",
      options: [
        "Blocking traffic by Pod IP",
        "Allowing or denying requests based on HTTP method, URL path, or verified JWT claims (e.g., allow `GET /health` but deny `DELETE /users`)",
        "Dropping Linux capabilities",
        "Encrypting etcd at rest"
      ],
      correct: 1,
      explanation: "Standard Kubernetes `NetworkPolicy` operates at L3/L4 (IPs, ports, protocols). Service meshes operate at L7 and can enforce policies on HTTP methods, paths, headers, and JWTs."
    },
    {
      id: "m4-q25",
      domain: "Platform Security",
      topic: "Image Vulnerability Scanner",
      question: "Which open-source CNCF/Aqua tool is commonly used to scan container images, filesystems, and Kubernetes manifests for CVEs, misconfigurations, and exposed secrets?",
      options: [
        "Trivy",
        "CoreDNS",
        "kubeadm",
        "Metrics Server"
      ],
      correct: 0,
      explanation: "Trivy is a widely adopted open-source security scanner for container images, IaC/Kubernetes manifests, SBOM generation, and secret detection."
    },
    {
      id: "m4-q26",
      domain: "Platform Security",
      topic: "Kube-apiserver Admission Plugins",
      question: "Which built-in Kubernetes admission plugin rejects Pods that attempt to use `ImagePullPolicy: IfNotPresent` or `Never` when the image tag is `:latest`, forcing `Always`?",
      options: [
        "AlwaysPullImages",
        "NodeRestriction",
        "PodSecurity",
        "ResourceQuota"
      ],
      correct: 0,
      explanation: "`AlwaysPullImages` rewrites every Pod's `imagePullPolicy` to `Always`. This prevents a multi-tenant security bypass where a Pod uses a cached local image already pulled onto the node by another tenant's `imagePullSecret`."
    },
    {
      id: "m4-q27",
      domain: "Platform Security",
      topic: "Secrets Encryption & Rotation",
      question: "After updating `EncryptionConfiguration` with a new primary encryption key, what must an administrator run to re-encrypt existing Secrets stored in etcd with the new key?",
      options: [
        "`kubectl get secrets --all-namespaces -o json | kubectl replace -f -`",
        "`kubectl delete secrets --all`",
        "`etcdctl defrag`",
        "`kubeadm reset`"
      ],
      correct: 0,
      explanation: "Updating `EncryptionConfiguration` only encrypts newly written Secrets. Existing Secrets in etcd must be read and re-written (`kubectl get secrets -A -o json | kubectl replace -f -`) to be re-encrypted with the new key."
    },
    {
      id: "m4-q28",
      domain: "Platform Security",
      topic: "Runtime Security Enforcement",
      question: "What is the key difference between a passive runtime detection tool (alerting only) and an active runtime enforcement tool (such as Tetragon or Falco Talon / seccomp)?",
      options: [
        "Detection alerts after/when a suspicious syscall occurs; active enforcement can synchronously block/kill the offending process or syscall in the kernel before damage completes",
        "Passive detection deletes the cluster automatically",
        "Active enforcement only runs in CI/CD",
        "There is no difference"
      ],
      correct: 0,
      explanation: "Alerting notifies responders (essential for visibility), whereas inline kernel enforcement (e.g., Tetragon eBPF enforcement, seccomp, AppArmor) can block disallowed syscalls/executions synchronously."
    },

    // 6. Compliance and Security Frameworks (2 questions)
    {
      id: "m4-q29",
      domain: "Compliance and Security Frameworks",
      topic: "Kubescape / Compliance Scanning",
      question: "How do tools like `Kubescape` help teams maintain Kubernetes compliance?",
      options: [
        "They automatically patch the Linux kernel",
        "They scan clusters and YAML/Helm manifests against frameworks like NSA-CISA, MITRE ATT&CK, and CIS Benchmarks, producing risk scores and remediation guidance",
        "They replace `kube-proxy`",
        "They issue TLS certificates from Let's Encrypt"
      ],
      correct: 1,
      explanation: "Kubescape (a CNCF project) evaluates Kubernetes clusters and IaC manifests against multiple security frameworks (NSA-CISA, MITRE, CIS) and highlights RBAC/configuration attack paths."
    },
    {
      id: "m4-q30",
      domain: "Compliance and Security Frameworks",
      topic: "Continuous Compliance & Drift",
      question: "Why is periodic or continuous compliance scanning necessary even after a cluster passes its initial CIS Benchmark audit?",
      options: [
        "Because Kubernetes deletes RBAC rules every 24 hours",
        "Because configuration drift, newly deployed workloads, Kubernetes version upgrades, and newly discovered CVEs continuously change the cluster's security posture",
        "Because `kube-bench` only checks 10% of rules per run",
        "Because etcd keys expire weekly"
      ],
      correct: 1,
      explanation: "Security posture is dynamic: new Deployments, ad-hoc RBAC changes, node updates, and emerging CVEs cause compliance drift over time, requiring continuous monitoring and admission controls."
    }
  ]
});
