window.KCSA_MOCKS = window.KCSA_MOCKS || [];

window.KCSA_MOCKS.push({
  id: "mock-1",
  title: "Mock Exam 1: Core Foundations & Cluster Hardening",
  subtitle: "Balanced 30-question simulation covering the 4Cs, control plane, RBAC, and threat fundamentals.",
  durationMinutes: 45,
  passingScore: 75,
  questions: [
    // 1. Overview of Cloud Native Security (4 questions)
    {
      id: "m1-q1",
      domain: "Overview of Cloud Native Security",
      topic: "4Cs of Cloud Native Security",
      question: "In the CNCF 4Cs of Cloud Native Security model, which layer forms the outermost foundation upon which all other layers depend?",
      options: [
        "Cluster",
        "Container",
        "Cloud (or Co-located/Corporate Data Center)",
        "Code"
      ],
      correct: 2,
      explanation: "The 4Cs model consists of Cloud, Cluster, Container, and Code, layered concentrically from outermost to innermost. Cloud (or physical data center) is the outermost layer; if it is compromised, security controls in inner layers cannot be fully trusted."
    },
    {
      id: "m1-q2",
      domain: "Overview of Cloud Native Security",
      topic: "Shared Responsibility Model",
      question: "When running a managed Kubernetes service (such as EKS, GKE, or AKS), who is primarily responsible for patching the Kubernetes API server and securing the underlying etcd datastore?",
      options: [
        "The customer's cluster administrator",
        "The cloud service provider",
        "The container runtime maintainer",
        "The application development team"
      ],
      correct: 1,
      explanation: "In managed Kubernetes offerings, the cloud provider manages the control plane (API server, etcd, controller-manager, scheduler), while the customer remains responsible for cluster configuration, RBAC, workload security, and container images."
    },
    {
      id: "m1-q3",
      domain: "Overview of Cloud Native Security",
      topic: "Container Isolation",
      question: "Which Linux kernel feature restricts what system resources (such as CPU, memory, and disk I/O) a container can consume, preventing noisy-neighbor Denial of Service?",
      options: [
        "Namespaces",
        "Control Groups (cgroups)",
        "AppArmor",
        "Capabilities"
      ],
      correct: 1,
      explanation: "Control groups (cgroups) limit and account for resource usage (CPU, memory, I/O, PIDs) per process group. Namespaces isolate what a process can see (PIDs, network, mounts), whereas cgroups limit how much it can use."
    },
    {
      id: "m1-q4",
      domain: "Overview of Cloud Native Security",
      topic: "Artifact Repository Security",
      question: "What is the primary security benefit of using immutable image tags and digest-based references (e.g., `nginx@sha256:...`) in Kubernetes Pod manifests?",
      options: [
        "It automatically encrypts the image layers at rest on the node",
        "It prevents tag-mutability attacks where a compromised registry overwrites `:latest` with malicious code",
        "It bypasses the need for ImagePullSecrets in private registries",
        "It reduces the image size by stripping unused layers"
      ],
      correct: 1,
      explanation: "Referencing images by their cryptographic SHA-256 digest ensures that the exact verified artifact is pulled every time, preventing an attacker who compromises a tag (like `:v1` or `:latest`) from silently swapping in a malicious image."
    },

    // 2. Kubernetes Cluster Component Security (7 questions)
    {
      id: "m1-q5",
      domain: "Kubernetes Cluster Component Security",
      topic: "kube-apiserver",
      question: "Which flag on `kube-apiserver` should be set to `false` in production clusters to prevent unauthenticated requests from being treated as `system:anonymous`?",
      options: [
        "--allow-privileged",
        "--anonymous-auth",
        "--enable-admission-plugins",
        "--insecure-port"
      ],
      correct: 1,
      explanation: "Setting `--anonymous-auth=false` disables anonymous requests to the API server, requiring all requests to present valid authentication credentials before reaching authorization."
    },
    {
      id: "m1-q6",
      domain: "Kubernetes Cluster Component Security",
      topic: "etcd Security",
      question: "Why is securing network access and client certificate authentication to `etcd` critical in a Kubernetes cluster?",
      options: [
        "etcd stores all cluster state, including Secrets, in a key-value store; direct access bypasses kube-apiserver RBAC and admission control",
        "etcd directly executes container workloads on worker nodes",
        "etcd acts as the cluster's external ingress load balancer",
        "etcd issues TLS certificates to external end users"
      ],
      correct: 0,
      explanation: "etcd is the backing store for all Kubernetes objects, including Secrets. Any entity that can read/write directly to etcd bypasses API server authentication, RBAC, and admission controllers. Therefore, only `kube-apiserver` should be allowed to connect to etcd via mTLS."
    },
    {
      id: "m1-q7",
      domain: "Kubernetes Cluster Component Security",
      topic: "Kubelet Security",
      question: "Which Kubelet configuration ensures that the Kubelet API (port 10250) authenticates incoming requests from the API server using x509 client certificates rather than allowing anonymous access?",
      options: [
        "authentication.anonymous.enabled: false and authentication.x509.clientCAFile configured",
        "authorization.mode: AlwaysAllow",
        "readOnlyPort: 10255",
        "protectKernelDefaults: false"
      ],
      correct: 0,
      explanation: "Disabling anonymous auth (`authentication.anonymous.enabled: false`), configuring `clientCAFile` for x509 client cert validation, and setting `authorization.mode: Webhook` ensures only authorized API server requests can access Kubelet endpoints."
    },
    {
      id: "m1-q8",
      domain: "Kubernetes Cluster Component Security",
      topic: "Control Plane Architecture",
      question: "Which component is responsible for watching newly created Pods with no assigned node and selecting an appropriate node for them to run on?",
      options: [
        "kube-controller-manager",
        "kube-scheduler",
        "kube-proxy",
        "coredns"
      ],
      correct: 1,
      explanation: "`kube-scheduler` watches for unscheduled Pods and assigns them to nodes based on resource requirements, taints/tolerations, affinity rules, and Pod topology spread constraints."
    },
    {
      id: "m1-q9",
      domain: "Kubernetes Cluster Component Security",
      topic: "Container Runtime",
      question: "Which interface allows Kubernetes to interact with different container runtimes (such as containerd or CRI-O) in a standardized way?",
      options: [
        "CNI (Container Network Interface)",
        "CSI (Container Storage Interface)",
        "CRI (Container Runtime Interface)",
        "OCI (Open Container Initiative)"
      ],
      correct: 2,
      explanation: "CRI (Container Runtime Interface) is the gRPC plugin interface between the Kubelet and container runtimes like containerd and CRI-O. CNI handles networking, CSI handles storage, and OCI defines image/runtime specs."
    },
    {
      id: "m1-q10",
      domain: "Kubernetes Cluster Component Security",
      topic: "kube-proxy & Networking",
      question: "What is the primary role of `kube-proxy` on each worker node?",
      options: [
        "Terminating TLS for external Ingress traffic",
        "Maintaining network rules (iptables/IPVS/nftables) on nodes to route traffic to Service backends",
        "Assigning Pod IP addresses from the node's CIDR block",
        "Enforcing NetworkPolicies between namespaces"
      ],
      correct: 1,
      explanation: "`kube-proxy` implements the Kubernetes Service concept by maintaining host network rules (iptables, IPVS, etc.) that forward traffic destined for Service Virtual IPs to backing Pods. Note that NetworkPolicies are enforced by the CNI plugin, not kube-proxy."
    },
    {
      id: "m1-q11",
      domain: "Kubernetes Cluster Component Security",
      topic: "Encryption at Rest",
      question: "How does Kubernetes encrypt Secrets stored in etcd at rest?",
      options: [
        "By default, Secrets are encrypted with AES-256-GCM out of the box",
        "By configuring an `EncryptionConfiguration` file and passing `--encryption-provider-config` to `kube-apiserver`",
        "By setting `immutable: true` on each Secret manifest",
        "By enabling `etcd --auto-tls` on the etcd cluster"
      ],
      correct: 1,
      explanation: "By default, Secrets in etcd are only base64-encoded (not encrypted). To encrypt them at rest, administrators must configure an `EncryptionConfiguration` (using providers like `aescbc`, `aesgcm`, or `kms`) and pass `--encryption-provider-config` to `kube-apiserver`."
    },

    // 3. Kubernetes Security Fundamentals (7 questions)
    {
      id: "m1-q12",
      domain: "Kubernetes Security Fundamentals",
      topic: "Pod Security Standards",
      question: "Which Pod Security Standard (PSS) profile is the most restrictive and follows current Pod hardening best practices (disallowing privilege escalation, host namespaces, and requiring non-root)?",
      options: [
        "Privileged",
        "Baseline",
        "Restricted",
        "Enforced"
      ],
      correct: 2,
      explanation: "Pod Security Standards define three profiles: Privileged (unrestricted), Baseline (minimally restrictive, prevents known privilege escalations), and Restricted (heavily restricted, enforces non-root, dropping capabilities, seccomp, etc.)."
    },
    {
      id: "m1-q13",
      domain: "Kubernetes Security Fundamentals",
      topic: "Pod Security Admission",
      question: "In Pod Security Admission (PSA), which namespace label mode allows a Pod to be created even if it violates the policy, while recording an event in the audit log?",
      options: [
        "pod-security.kubernetes.io/enforce",
        "pod-security.kubernetes.io/audit",
        "pod-security.kubernetes.io/warn",
        "pod-security.kubernetes.io/exempt"
      ],
      correct: 1,
      explanation: "PSA supports three modes: `enforce` (rejects violating Pods), `audit` (allows creation but records an audit annotation), and `warn` (allows creation but displays a user-facing warning)."
    },
    {
      id: "m1-q14",
      domain: "Kubernetes Security Fundamentals",
      topic: "RBAC",
      question: "What is the key difference between a `Role` and a `ClusterRole` in Kubernetes RBAC?",
      options: [
        "A Role can only grant `get` and `list`, whereas a ClusterRole grants `create` and `delete`",
        "A Role is scoped to a single namespace, whereas a ClusterRole is cluster-scoped and can grant access to cluster-wide resources or across all namespaces",
        "A Role binds to ServiceAccounts, whereas a ClusterRole only binds to external OIDC users",
        "A Role is enforced by Kubelet, whereas a ClusterRole is enforced by kube-scheduler"
      ],
      correct: 1,
      explanation: "A `Role` defines permissions within a specific namespace. A `ClusterRole` is non-namespaced and can grant access to cluster-scoped resources (like Nodes or PersistentVolumes), non-resource endpoints (like `/healthz`), or namespaced resources across all namespaces."
    },
    {
      id: "m1-q15",
      domain: "Kubernetes Security Fundamentals",
      topic: "ServiceAccounts",
      question: "To follow the principle of least privilege for Pods that do not need to communicate with the Kubernetes API, what should you set on the Pod or ServiceAccount?",
      options: [
        "automountServiceAccountToken: false",
        "hostNetwork: false",
        "restartPolicy: Never",
        "enableServiceLinks: false"
      ],
      correct: 0,
      explanation: "Setting `automountServiceAccountToken: false` prevents Kubernetes from mounting the ServiceAccount JWT token at `/var/run/secrets/kubernetes.io/serviceaccount/token`, reducing blast radius if the container is compromised."
    },
    {
      id: "m1-q16",
      domain: "Kubernetes Security Fundamentals",
      topic: "NetworkPolicies",
      question: "By default, if no `NetworkPolicy` exists in a namespace, what is the traffic behavior between Pods in a Kubernetes cluster?",
      options: [
        "All ingress and egress traffic is denied by default",
        "Only traffic within the same namespace is allowed",
        "All ingress and egress traffic is allowed between all Pods",
        "Only DNS traffic on port 53 is allowed"
      ],
      correct: 2,
      explanation: "In Kubernetes, Pods are non-isolated by default: all Pod-to-Pod traffic is allowed until at least one `NetworkPolicy` selects a Pod, at which point only explicitly allowed traffic is permitted."
    },
    {
      id: "m1-q17",
      domain: "Kubernetes Security Fundamentals",
      topic: "Audit Logging",
      question: "Which Kubernetes Audit Policy level logs request metadata (user, timestamp, resource, verb) AND the request body, but NOT the response body?",
      options: [
        "None",
        "Metadata",
        "Request",
        "RequestResponse"
      ],
      correct: 2,
      explanation: "The four audit levels are: `None` (don't log), `Metadata` (metadata only), `Request` (metadata + request body, no response body), and `RequestResponse` (metadata + request + response bodies)."
    },
    {
      id: "m1-q18",
      domain: "Kubernetes Security Fundamentals",
      topic: "SecurityContext",
      question: "Which `securityContext` setting ensures a container cannot gain more privileges than its parent process (for example, via `setuid` binaries)?",
      options: [
        "readOnlyRootFilesystem: true",
        "allowPrivilegeEscalation: false",
        "privileged: false",
        "runAsNonRoot: true"
      ],
      correct: 1,
      explanation: "`allowPrivilegeEscalation: false` sets the Linux `no_new_privs` flag on the container process, preventing it from gaining additional privileges via `setuid`/`setgid` binaries or filesystem capabilities."
    },

    // 4. Kubernetes Threat Model (5 questions)
    {
      id: "m1-q19",
      domain: "Kubernetes Threat Model",
      topic: "Container Breakout",
      question: "Which Pod configuration poses the highest risk of a trivial container escape to the underlying worker node?",
      options: [
        "Mounting an `emptyDir` volume with a 100Mi sizeLimit",
        "Running a container with `privileged: true` and mounting the host `/var/run/docker.sock` or `/var/run/containerd/containerd.sock`",
        "Setting `readOnlyRootFilesystem: true`",
        "Using `runAsUser: 1000` with `DROP: [ALL]` capabilities"
      ],
      correct: 1,
      explanation: "A `privileged: true` container disables most kernel isolation mechanisms (seccomp, AppArmor, capabilities, device cgroups), and mounting the host container runtime socket gives the container full control to spawn privileged host containers."
    },
    {
      id: "m1-q20",
      domain: "Kubernetes Threat Model",
      topic: "Privilege Escalation via RBAC",
      question: "If an attacker compromises a ServiceAccount that has `create` permission on `pods` in a namespace, how could they escalate privileges?",
      options: [
        "They can read etcd directly over port 2379",
        "They can create a Pod that mounts a high-privilege ServiceAccount token already in that namespace or mounts sensitive host paths (if allowed by PSA)",
        "They can modify the kube-apiserver binary on the control plane",
        "They can automatically decrypt KMS-encrypted Secrets"
      ],
      correct: 1,
      explanation: "Granting `pods/create` without Pod Security Admission restrictions allows a user to schedule a Pod with any `serviceAccountName` in that namespace or with dangerous `hostPath` / `hostNetwork` settings, leading to privilege escalation."
    },
    {
      id: "m1-q21",
      domain: "Kubernetes Threat Model",
      topic: "Denial of Service",
      question: "Which Kubernetes mechanism protects a namespace from resource exhaustion caused by a runaway Deployment creating thousands of Pods or requesting excessive CPU/memory?",
      options: [
        "NetworkPolicy",
        "ResourceQuota and LimitRange",
        "PodDisruptionBudget",
        "ValidatingAdmissionWebhook"
      ],
      correct: 1,
      explanation: "`ResourceQuota` caps total resource consumption (CPU, memory, object counts) in a namespace, while `LimitRange` sets default and min/max per-Pod/container requests and limits."
    },
    {
      id: "m1-q22",
      domain: "Kubernetes Threat Model",
      topic: "Sensitive Data Access",
      question: "Why is passing sensitive credentials via Kubernetes `env` variables from Secrets sometimes considered less secure than mounting them as tmpfs files?",
      options: [
        "Environment variables are not base64-encoded",
        "Environment variables can be exposed in crash dumps, `/proc/<pid>/environ`, debug logs, or child processes",
        "Mounted Secret files are encrypted by the container runtime using RSA",
        "Environment variables cannot be updated without deleting the namespace"
      ],
      correct: 1,
      explanation: "Environment variables are frequently leaked in process listings, `/proc/<pid>/environ`, application crash dumps, and error logs, and are inherited by all child processes."
    },
    {
      id: "m1-q23",
      domain: "Kubernetes Threat Model",
      topic: "Trust Boundaries",
      question: "In the Kubernetes threat model, what is the primary trust boundary between the control plane and worker nodes?",
      options: [
        "The Ingress controller",
        "The API server / Kubelet TLS boundary (and NodeRestriction admission plugin)",
        "CoreDNS UDP port 53",
        "The container image registry"
      ],
      correct: 1,
      explanation: "Worker nodes are generally considered less trusted than the control plane. Mutual TLS between `kube-apiserver` and `kubelet`, combined with the `Node` authorizer and `NodeRestriction` admission controller, enforces this trust boundary so a compromised node cannot modify arbitrary cluster objects."
    },

    // 5. Platform Security (5 questions)
    {
      id: "m1-q24",
      domain: "Platform Security",
      topic: "Supply Chain Security",
      question: "What is an SBOM (Software Bill of Materials) used for in cloud-native platform security?",
      options: [
        "Encrypting network traffic between microservices",
        "Providing a machine-readable inventory of all packages, libraries, and dependencies inside an artifact/image for vulnerability tracking",
        "Scheduling Pods onto GPU-enabled nodes",
        "Rotating TLS certificates for the API server"
      ],
      correct: 1,
      explanation: "An SBOM (e.g., SPDX or CycloneDX) lists all software components and dependencies in an image or application, enabling rapid impact assessment when new CVEs (like Log4Shell) are disclosed."
    },
    {
      id: "m1-q25",
      domain: "Platform Security",
      topic: "Admission Control",
      question: "In the Kubernetes API request lifecycle, in what order are Admission Controllers executed relative to Authentication and Authorization?",
      options: [
        "Admission Control -> Authentication -> Authorization",
        "Authentication -> Authorization -> Mutating Admission -> Validating Admission",
        "Authorization -> Validating Admission -> Authentication",
        "Mutating Admission -> Authentication -> etcd persistence"
      ],
      correct: 1,
      explanation: "Every API request first goes through Authentication, then Authorization (RBAC), then Mutating Admission Controllers (which can modify the object), then Schema Validation, and finally Validating Admission Controllers before being persisted to etcd."
    },
    {
      id: "m1-q26",
      domain: "Platform Security",
      topic: "Service Mesh",
      question: "How does a service mesh (such as Istio or Linkerd) typically enforce mutual TLS (mTLS) between Pods without requiring changes to application code?",
      options: [
        "By modifying the Linux kernel TCP stack",
        "By injecting a sidecar proxy container (or using an ambient/node-level proxy) that intercepts Pod traffic and handles TLS termination/origination",
        "By storing plaintext passwords in ConfigMaps",
        "By replacing kube-apiserver with Envoy"
      ],
      correct: 1,
      explanation: "Service meshes commonly inject a sidecar proxy (like Envoy) into each Pod—or use a per-node ambient proxy—to transparently intercept traffic, verify workload identities (e.g., SPIFFE), and establish mTLS."
    },
    {
      id: "m1-q27",
      domain: "Platform Security",
      topic: "Image Signing & Verification",
      question: "Which CNCF/Linux Foundation tool is widely used to cryptographically sign and verify container images and OCI artifacts (supporting keyless OIDC signing)?",
      options: [
        "Cosign (Sigstore)",
        "kubeadm",
        "Helm",
        "coredns"
      ],
      correct: 0,
      explanation: "Cosign (part of the Sigstore project) enables signing and verifying OCI container images and artifacts, and integrates with admission controllers like Kyverno or OPA Gatekeeper to block unsigned images."
    },
    {
      id: "m1-q28",
      domain: "Platform Security",
      topic: "Observability & Runtime Security",
      question: "Which CNCF graduated project uses eBPF / kernel probes to detect anomalous runtime behavior inside containers (such as unexpected shells or sensitive file reads) in real time?",
      options: [
        "Falco",
        "Prometheus",
        "Jaeger",
        "Fluentd"
      ],
      correct: 0,
      explanation: "Falco is a CNCF graduated cloud-native runtime security project that monitors Linux syscalls (via eBPF or kernel module) and Kubernetes audit events against security rules to alert on suspicious behavior."
    },

    // 6. Compliance and Security Frameworks (2 questions)
    {
      id: "m1-q29",
      domain: "Compliance and Security Frameworks",
      topic: "CIS Kubernetes Benchmark",
      question: "What is the primary purpose of running a tool like `kube-bench` against a Kubernetes cluster?",
      options: [
        "To load-test the cluster's Ingress throughput",
        "To audit cluster components against the CIS Kubernetes Benchmark security configuration checks",
        "To scan container images for outdated npm packages",
        "To migrate workloads from Docker to containerd"
      ],
      correct: 1,
      explanation: "`kube-bench` (by Aqua Security) automates checking whether Kubernetes control plane and worker node configurations comply with the Center for Internet Security (CIS) Kubernetes Benchmark."
    },
    {
      id: "m1-q30",
      domain: "Compliance and Security Frameworks",
      topic: "Supply Chain Frameworks",
      question: "Which framework defines incremental maturity levels (Levels 1–3+) for securing software supply chain integrity, provenance, and build isolation?",
      options: [
        "SLSA (Supply-chain Levels for Software Artifacts)",
        "STRIDE",
        "MITRE ATT&CK",
        "PCI-DSS"
      ],
      correct: 0,
      explanation: "SLSA (Supply-chain Levels for Software Artifacts) is a security framework providing standards and controls to prevent tampering, improve integrity, and secure packages and infrastructure in software supply chains."
    }
  ]
});
