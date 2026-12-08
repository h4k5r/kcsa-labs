window.KCSA_MOCKS = window.KCSA_MOCKS || [];

window.KCSA_MOCKS.push({
  id: "mock-6",
  title: "Mock Exam 6: Hardening, Incident Response & Cloud Edge",
  subtitle: "30-question simulation testing audit retention, certificate lifecycle, container forensics, and compliance.",
  durationMinutes: 45,
  passingScore: 75,
  questions: [
    // 1. Overview of Cloud Native Security (4 questions)
    {
      id: "m6-q1",
      domain: "Overview of Cloud Native Security",
      topic: "4Cs - Container Layer",
      question: "Which security control is applied at the 'Container' layer of the CNCF 4Cs model?",
      options: [
        "Enabling VPC Flow Logs",
        "Image vulnerability scanning, image signing, dropping Linux capabilities, and running as a non-root user",
        "Configuring `kube-apiserver` audit policies",
        "Rotating cloud root account MFA"
      ],
      correct: 1,
      explanation: "The Container layer focuses on image integrity (scanning, signing, minimal base images) and container runtime hardening (non-root, capabilities, seccomp/AppArmor)."
    },
    {
      id: "m6-q2",
      domain: "Overview of Cloud Native Security",
      topic: "Shared Kernel vs MicroVMs",
      question: "Why do organizations running multi-tenant untrusted code (such as CI runners or serverless functions) on Kubernetes often use Kata Containers or Firecracker microVMs?",
      options: [
        "Because they run faster than bare-metal processes without any isolation",
        "Because each Pod gets its own dedicated hardware-virtualized guest kernel, isolating tenants from host kernel exploits",
        "Because they eliminate the need for RBAC",
        "Because they allow containers to share `/var/run/docker.sock` safely"
      ],
      correct: 1,
      explanation: "Hardware-virtualized microVMs (Kata Containers / Firecracker) provide a VM-level kernel boundary per Pod via `RuntimeClass`, strongly mitigating shared-kernel escapes."
    },
    {
      id: "m6-q3",
      domain: "Overview of Cloud Native Security",
      topic: "Secret Scanning in CI",
      question: "Which type of tool should run as a pre-commit hook or early CI check to prevent AWS keys, private TLS keys, and tokens from ever entering container images or Git history?",
      options: [
        "Secret detection scanners (such as Gitleaks or TruffleHog)",
        "Load balancers",
        "PodDisruptionBudgets",
        "ClusterAutoscaler"
      ],
      correct: 0,
      explanation: "Secret scanners (Gitleaks, TruffleHog, GitHub Secret Scanning) catch accidentally committed credentials before they propagate into Git history or container layers."
    },
    {
      id: "m6-q4",
      domain: "Overview of Cloud Native Security",
      topic: "Rootless Containers",
      question: "What does running a container runtime (such as `containerd` or `Podman`) in 'rootless' mode mean?",
      options: [
        "The container runtime daemon itself and its child containers run under an unprivileged host user account without needing root privileges on the host",
        "Containers have no filesystem",
        "Containers are forced to run as UID 0",
        "TLS is disabled on the node"
      ],
      correct: 0,
      explanation: "Rootless mode runs the runtime daemon and containers inside user namespaces as an unprivileged user, reducing the impact of both runtime and container vulnerabilities."
    },

    // 2. Kubernetes Cluster Component Security (7 questions)
    {
      id: "m6-q5",
      domain: "Kubernetes Cluster Component Security",
      topic: "Certificate Expiration & Renewal",
      question: "In a `kubeadm`-managed Kubernetes cluster, how long are the control-plane serving and client certificates valid by default, and which command renews them?",
      options: [
        "10 years; `kubectl renew certs`",
        "1 year; `kubeadm certs renew all` (with `kubeadm certs check-expiration` to inspect)",
        "24 hours; `etcdctl cert renew`",
        "They never expire"
      ],
      correct: 1,
      explanation: "`kubeadm` issues leaf certificates valid for 1 year (CA valid for 10 years). `kubeadm certs check-expiration` and `kubeadm certs renew all` manage their lifecycle."
    },
    {
      id: "m6-q6",
      domain: "Kubernetes Cluster Component Security",
      topic: "Audit Log Retention",
      question: "Which `kube-apiserver` flags ensure audit logs on disk do not fill up the control plane node's filesystem while retaining sufficient forensic history?",
      options: [
        "`--audit-log-maxage`, `--audit-log-maxbackup`, and `--audit-log-maxsize`",
        "`--anonymous-auth=true` and `--profiling=true`",
        "`--etcd-compaction-interval`",
        "`--allow-privileged=false`"
      ],
      correct: 0,
      explanation: "Setting `--audit-log-maxage` (days), `--audit-log-maxbackup` (number of rotated files), and `--audit-log-maxsize` (MB) prevents disk exhaustion while preserving audit history."
    },
    {
      id: "m6-q7",
      domain: "Kubernetes Cluster Component Security",
      topic: "Kubelet EventRecordQPS & Logging",
      question: "Why is it important to forward control plane and Kubelet logs off the nodes to a centralized SIEM or log aggregator?",
      options: [
        "So attackers who compromise a node or Pod cannot erase local `/var/log` evidence, and so security teams can correlate events cluster-wide",
        "Because Kubernetes deletes logs every 60 seconds",
        "Because `kubectl logs` requires a SIEM",
        "To speed up `kube-scheduler`"
      ],
      correct: 0,
      explanation: "Offloading logs to an external, append-only SIEM preserves forensic integrity if a node is compromised and enables cross-node threat correlation."
    },
    {
      id: "m6-q8",
      domain: "Kubernetes Cluster Component Security",
      topic: "kube-apiserver ServiceAccount Issuer",
      question: "In `kube-apiserver`, what is the purpose of `--service-account-signing-key-file` and `--service-account-key-file`?",
      options: [
        "They specify the private key used to sign projected ServiceAccount JWT tokens and the public key(s) used to verify them",
        "They encrypt `emptyDir` volumes",
        "They configure SSH keys for worker nodes",
        "They sign container images in Docker Hub"
      ],
      correct: 0,
      explanation: "`kube-apiserver` signs ServiceAccount tokens with the private signing key and verifies incoming tokens using the public key file(s) (supporting seamless key rotation by listing both old and new public keys)."
    },
    {
      id: "m6-q9",
      domain: "Kubernetes Cluster Component Security",
      topic: "kube-proxy Mode & Security",
      question: "Why should `kube-proxy`'s metrics/healthz bind addresses not be exposed to untrusted external networks?",
      options: [
        "They expose internal service/endpoint metrics and node network state that aid reconnaissance",
        "They allow anyone to decrypt Secrets",
        "They serve container images",
        "They act as the cluster CA"
      ],
      correct: 0,
      explanation: "Binding internal control-plane and node-agent metrics/health endpoints to localhost or internal monitoring networks reduces unnecessary reconnaissance surface."
    },
    {
      id: "m6-q10",
      domain: "Kubernetes Cluster Component Security",
      topic: "CSI Volume Encryption",
      question: "When a StatefulSet stores sensitive customer data on a cloud block volume via CSI (e.g., AWS EBS or GCP Persistent Disk), how is that volume encrypted at rest?",
      options: [
        "By `kube-apiserver`'s `EncryptionConfiguration`",
        "By configuring encryption parameters (such as `encrypted: \"true\"` and a KMS key ID) on the `StorageClass` used by the CSI driver",
        "By base64-encoding the PersistentVolumeClaim YAML",
        "By setting `readOnlyRootFilesystem: true`"
      ],
      correct: 1,
      explanation: "`EncryptionConfiguration` only encrypts objects in etcd. PersistentVolumes are encrypted at rest via the `StorageClass` parameters passed to the CSI driver / cloud storage provider."
    },
    {
      id: "m6-q11",
      domain: "Kubernetes Cluster Component Security",
      topic: "Webhook Token Authenticator",
      question: "How does Kubernetes Webhook Token Authentication work when `kube-apiserver` is configured with `--authentication-token-webhook-config-file`?",
      options: [
        "kube-apiserver sends a `TokenReview` request with the bearer token to an external authentication service, which returns whether the token is valid and the user's identity/groups",
        "kube-apiserver disables RBAC",
        "Pods authenticate directly to etcd",
        "Kubelet issues OIDC tokens to users"
      ],
      correct: 0,
      explanation: "Webhook Token Authentication delegates bearer token validation to an external HTTP service via the `TokenReview` API."
    },

    // 3. Kubernetes Security Fundamentals (7 questions)
    {
      id: "m6-q12",
      domain: "Kubernetes Security Fundamentals",
      topic: "Pod Security - hostIPC",
      question: "What does setting `hostIPC: true` on a Pod allow, and why is it forbidden under `Baseline` and `Restricted` Pod Security Standards?",
      options: [
        "It allows the Pod to share the host's Inter-Process Communication (shared memory/semaphores) namespace, potentially reading or tampering with host or other processes' shared memory",
        "It allows the Pod to use IPv6",
        "It enables gRPC health checks",
        "It mounts the host's `/etc/hosts` read-only"
      ],
      correct: 0,
      explanation: "`hostIPC: true` exposes host System V IPC and POSIX message queues to the container, breaking process isolation."
    },
    {
      id: "m6-q13",
      domain: "Kubernetes Security Fundamentals",
      topic: "NetworkPolicy - All Pods vs Specific Ports",
      question: "If a `NetworkPolicy` allows ingress from `role: api` Pods on `port: 8080`, what happens to traffic from `role: api` Pods on `port: 9090`?",
      options: [
        "It is allowed because the source Pod label matches",
        "It is denied because both the source selector AND the specified port must match for traffic to be permitted",
        "It is redirected to port 8080",
        "It triggers a Pod restart"
      ],
      correct: 1,
      explanation: "Once a Pod is selected by an Ingress NetworkPolicy, only traffic matching BOTH the `from` peer and the `ports` list in a rule is allowed; all other ingress traffic is dropped."
    },
    {
      id: "m6-q14",
      domain: "Kubernetes Security Fundamentals",
      topic: "RBAC - System Groups",
      question: "Why is binding `system:unauthenticated` or `system:authenticated` to permissive `ClusterRoles` (like `view` or `cluster-admin`) a critical misconfiguration?",
      options: [
        "`system:authenticated` matches EVERY authenticated user and EVERY ServiceAccount in the entire cluster, and `system:unauthenticated` matches anonymous callers",
        "`system:authenticated` only matches `kube-scheduler`",
        "Those groups are ignored by RBAC",
        "They only apply to the `kube-public` namespace"
      ],
      correct: 0,
      explanation: "Binding broad built-in groups like `system:authenticated` or `system:serviceaccounts` to sensitive roles grants permissions to every workload or user in the cluster."
    },
    {
      id: "m6-q15",
      domain: "Kubernetes Security Fundamentals",
      topic: "Seccomp Localhost Profile",
      question: "When a Pod specifies `seccompProfile: { type: Localhost, localhostProfile: profiles/audit.json }`, where does the Kubelet look for `profiles/audit.json`?",
      options: [
        "Inside a ConfigMap named `seccomp`",
        "On the worker node's filesystem under `<kubelet-root-dir>/seccomp/profiles/audit.json` (typically `/var/lib/kubelet/seccomp/profiles/audit.json`)",
        "Inside the container image's `/etc` directory",
        "In etcd"
      ],
      correct: 1,
      explanation: "Custom `Localhost` seccomp profiles must be pre-deployed onto each worker node under the Kubelet's seccomp directory (`/var/lib/kubelet/seccomp/`)."
    },
    {
      id: "m6-q16",
      domain: "Kubernetes Security Fundamentals",
      topic: "Ephemeral Containers for Debugging",
      question: "How can an engineer debug a distroless production Pod (which has no shell or `curl`) without permanently modifying the Deployment or granting the app container extra tools?",
      options: [
        "Use `kubectl debug` to attach a temporary Ephemeral Container to the running Pod (and restrict `pods/ephemeralcontainers` RBAC in production)",
        "Rebuild the production image with `bash` and `nmap` permanently",
        "Set `privileged: true` on the Deployment",
        "SSH into the container's IP"
      ],
      correct: 0,
      explanation: "`kubectl debug` injects an ephemeral container sharing the target Pod's namespaces for live troubleshooting while keeping production images minimal—though `pods/ephemeralcontainers` RBAC should be tightly controlled."
    },
    {
      id: "m6-q17",
      domain: "Kubernetes Security Fundamentals",
      topic: "Secrets as Mounted Files",
      question: "When a Kubernetes `Secret` is mounted into a Pod as a volume, what happens if the Secret is updated in the API server (assuming `immutable` is not `true`)?",
      options: [
        "The Pod is immediately deleted",
        "Kubelet periodically syncs the updated Secret values into the mounted volume files (whereas Secret-backed environment variables do NOT update until Pod restart)",
        "The mounted files remain stale forever",
        "kube-apiserver rejects updates to mounted Secrets"
      ],
      correct: 1,
      explanation: "Mounted Secret volumes are eventually updated by Kubelet's sync loop (unless `subPath` is used), whereas environment variables injected from Secrets are static for the lifetime of the container."
    },
    {
      id: "m6-q18",
      domain: "Kubernetes Security Fundamentals",
      topic: "Pod Security - sysctls",
      question: "Why does Kubernetes categorize Linux `sysctls` into 'safe' (e.g., `net.ipv4.ip_local_port_range`) and 'unsafe' (e.g., `kernel.shm_rmid_forced`)?",
      options: [
        "Safe sysctls are namespaced per Pod and cannot affect other Pods or the host; unsafe sysctls are disabled by default because they can impact the node or other tenants",
        "Unsafe sysctls are only for Windows nodes",
        "Safe sysctls are encrypted in etcd",
        "There is no distinction in Kubernetes"
      ],
      correct: 0,
      explanation: "Unsafe sysctls are not properly isolated per Pod or can destabilize the host node, so Kubelet blocks them unless explicitly allowlisted with `--allowed-unsafe-sysctls`."
    },

    // 4. Kubernetes Threat Model (5 questions)
    {
      id: "m6-q19",
      domain: "Kubernetes Threat Model",
      topic: "Container Image Tampering",
      question: "An attacker compromises a CI/CD runner and pushes a trojanized image with the same `:v1.4.2` tag to the container registry. Which control detects and blocks this at Kubernetes admission time?",
      options: [
        "Setting `imagePullPolicy: Always` alone",
        "Enforcing cryptographic image signature verification (e.g., Cosign + Kyverno/Gatekeeper) and/or pinning immutable `@sha256:` digests",
        "Using `ClusterIP` Services",
        "Enabling `CoreDNS` caching"
      ],
      correct: 1,
      explanation: "Signature verification at admission ensures only images signed by a trusted key/OIDC identity are admitted, and `@sha256:` digests prevent tag-mutability swaps."
    },
    {
      id: "m6-q20",
      domain: "Kubernetes Threat Model",
      topic: "Denial of Service - Missing Limits",
      question: "What happens if a Pod is deployed without `resources.limits.memory` on a node?",
      options: [
        "Kubernetes automatically caps it at 128Mi",
        "A memory leak in that Pod can consume all available RAM on the worker node, triggering the Linux OOM killer and potentially crashing critical node daemons or neighbor Pods",
        "The Pod cannot be scheduled",
        "The Pod is moved to `kube-system`"
      ],
      correct: 1,
      explanation: "Unbounded memory usage allows a single buggy or malicious container to starve the entire node. `LimitRange` and `ResourceQuota` enforce memory/CPU boundaries."
    },
    {
      id: "m6-q21",
      domain: "Kubernetes Threat Model",
      topic: "Subverting Audit / Blind Spots",
      question: "Why might an attacker attempt to flood `kube-apiserver` with noisy requests or disable a runtime agent DaemonSet?",
      options: [
        "To create alert fatigue or blind spots (evasion) so their privilege escalation or data exfiltration goes unnoticed",
        "To improve cluster latency",
        "To rotate TLS certificates",
        "To upgrade `kubelet` automatically"
      ],
      correct: 0,
      explanation: "Defense evasion in Kubernetes includes deleting/tampering with security DaemonSets (like Falco) or flooding audit logs to mask malicious API calls."
    },
    {
      id: "m6-q22",
      domain: "Kubernetes Threat Model",
      topic: "Exposed Internal Services",
      question: "What is the risk of changing a sensitive internal Service (such as Redis, Elasticsearch, or Prometheus) from `type: ClusterIP` to `type: NodePort` on nodes with public IPs?",
      options: [
        "It exposes the service on `<NodeIP>:<NodePort>` across all nodes in the cluster, potentially making an unauthenticated internal datastore reachable from the public internet",
        "It makes the Service unreachable inside the cluster",
        "It forces mTLS on all traffic",
        "It deletes all Endpoints"
      ],
      correct: 0,
      explanation: "`NodePort` opens a port (30000–32767) on every node's IP interfaces. Without strict cloud firewall rules, unauthenticated internal services become publicly exposed."
    },
    {
      id: "m6-q23",
      domain: "Kubernetes Threat Model",
      topic: "kubeconfig Credential Theft",
      question: "A developer accidentally commits a `kubeconfig` file containing a client certificate or static bearer token to a public GitHub repository. What is the correct immediate response?",
      options: [
        "Delete the commit locally and do nothing else",
        "Immediately revoke/rotate the exposed credentials (delete the ServiceAccount token/Secret, revoke OIDC session, or rotate cluster CA if a static client cert was leaked) and audit API logs for unauthorized activity",
        "Rename the Kubernetes namespace",
        "Set `automountServiceAccountToken: false` on CoreDNS"
      ],
      correct: 1,
      explanation: "Once a credential hits a public repo, assume it is scraped by bots within seconds. Rotate/revoke the credential immediately and inspect API audit logs for abuse."
    },

    // 5. Platform Security (5 questions)
    {
      id: "m6-q24",
      domain: "Platform Security",
      topic: "Image Registry Quarantine",
      question: "What is the benefit of using a 'pull-through cache' or curated private registry rather than allowing worker nodes to pull images directly from public registries like Docker Hub?",
      options: [
        "It guarantees all public images have zero bugs",
        "It enables centralized vulnerability scanning, signature enforcement, allowlisting, and availability even if the upstream public registry is rate-limited or compromised",
        "It disables TLS verification",
        "It removes the need for `kubelet`"
      ],
      correct: 1,
      explanation: "Curated internal registries let platform teams scan, sign, and approve base images before cluster workloads can pull them, while avoiding upstream rate limits and typosquatting."
    },
    {
      id: "m6-q25",
      domain: "Platform Security",
      topic: "Service Mesh - PeerAuthentication",
      question: "In Istio, what is the difference between `STRICT` and `PERMISSIVE` mTLS mode in a `PeerAuthentication` policy?",
      options: [
        "`PERMISSIVE` accepts both plaintext and mTLS traffic (useful during migration); `STRICT` rejects all non-mTLS plaintext traffic",
        "`STRICT` disables TLS; `PERMISSIVE` enforces TLS 1.3",
        "Both modes reject all traffic",
        "`PERMISSIVE` only applies to Ingress"
      ],
      correct: 0,
      explanation: "`PERMISSIVE` eases onboarding into a service mesh by accepting plaintext from non-meshed workloads, while `STRICT` enforces mutual TLS for all service-to-service traffic."
    },
    {
      id: "m6-q26",
      domain: "Platform Security",
      topic: "Shift-Left IaC Scanning",
      question: "What does 'shift-left' security mean for Kubernetes YAML manifests, Helm charts, and Terraform configurations?",
      options: [
        "Moving all security checks to after a breach occurs",
        "Running automated misconfiguration and policy checks (e.g., Trivy, Checkov, Kubescape, Kyverno CLI) in developer IDEs and CI pull requests before manifests ever reach the cluster",
        "Running `kubectl apply` as `cluster-admin`",
        "Only scanning production clusters once a quarter"
      ],
      correct: 1,
      explanation: "Shift-left catches insecure defaults (e.g., `privileged: true`, missing resource limits, public S3 buckets) in CI/CD before deployment, saving remediation time and preventing misconfigurations from reaching production."
    },
    {
      id: "m6-q27",
      domain: "Platform Security",
      topic: "Admission Control - Namespace Exclusions",
      question: "Why should custom `ValidatingWebhookConfigurations` (like Gatekeeper or Kyverno) usually exclude `kube-system` (or configure `failurePolicy` carefully) when blocking Pods?",
      options: [
        "Because `kube-system` Pods are never important",
        "To prevent a webhook outage or self-blocking rule from deadlocking core cluster control-plane/CNI/webhook Pods during node recovery or startup",
        "Because `kube-system` does not support YAML",
        "Because admission webhooks cannot inspect `kube-system`"
      ],
      correct: 1,
      explanation: "If a webhook blocks its own Pods or CNI/CoreDNS Pods in `kube-system` (especially with `failurePolicy: Fail`), the cluster can enter a bootstrap deadlock."
    },
    {
      id: "m6-q28",
      domain: "Platform Security",
      topic: "Container Forensics",
      question: "Why is capturing container logs (`kubectl logs --previous`) and node runtime telemetry before deleting a compromised Pod important during incident response?",
      options: [
        "Because containers are ephemeral: once a Pod is deleted, its writable overlay filesystem and in-memory state are destroyed",
        "Because deleting a Pod also deletes etcd",
        "Because `kubectl logs` encrypts the cluster",
        "Because Pod deletion disables RBAC"
      ],
      correct: 0,
      explanation: "Ephemeral containers lose their local filesystem and process memory upon termination. Preserving logs, filesystem diffs, or memory captures (or quarantining via NetworkPolicy first) is key for root-cause analysis."
    },

    // 6. Compliance and Security Frameworks (2 questions)
    {
      id: "m6-q29",
      domain: "Compliance and Security Frameworks",
      topic: "Regulatory Compliance in Kubernetes",
      question: "When hosting workloads subject to PCI-DSS, HIPAA, or SOC 2 on Kubernetes, how do Kubernetes controls map to compliance requirements?",
      options: [
        "Kubernetes certifications automatically make any app compliant without configuration",
        "Controls like RBAC (least privilege), NetworkPolicies (segmentation), TLS/mTLS + etcd encryption (encryption in transit/at rest), and API Audit Logs (access logging) provide technical evidence for audit controls",
        "Compliance frameworks forbid using containers",
        "Only `kube-proxy` is audited for SOC 2"
      ],
      correct: 1,
      explanation: "Compliance frameworks require verifiable controls for access control, network segmentation, encryption, vulnerability management, and audit trails—all of which map directly to hardened Kubernetes features."
    },
    {
      id: "m6-q30",
      domain: "Compliance and Security Frameworks",
      topic: "CNCF Cloud Native Security Whitepaper",
      question: "According to the CNCF Cloud Native Security Whitepaper, across which four lifecycle phases should security be integrated?",
      options: [
        "Develop, Distribute, Deploy, and Runtime",
        "Plan, Buy, Install, and Forget",
        "Build, Reboot, Scale, and Delete",
        "Encode, Decode, Compress, and Archive"
      ],
      correct: 0,
      explanation: "The CNCF Cloud Native Security Whitepaper structures cloud-native security across four lifecycle phases: Develop, Distribute, Deploy, and Runtime."
    }
  ]
});
