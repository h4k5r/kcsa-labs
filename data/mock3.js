window.KCSA_MOCKS = window.KCSA_MOCKS || [];

window.KCSA_MOCKS.push({
  id: "mock-3",
  title: "Mock Exam 3: Supply Chain, Runtime & Compliance",
  subtitle: "30-question simulation focusing on container sandboxing, image provenance, audit logging, and security frameworks.",
  durationMinutes: 45,
  passingScore: 75,
  questions: [
    // 1. Overview of Cloud Native Security (4 questions)
    {
      id: "m3-q1",
      domain: "Overview of Cloud Native Security",
      topic: "Workload Isolation",
      question: "When running untrusted or multi-tenant workloads in Kubernetes, which RuntimeClass approach provides stronger kernel isolation than standard Linux namespaces and cgroups alone?",
      options: [
        "Using `hostNetwork: true`",
        "Sandboxed runtimes such as gVisor (user-space kernel) or Kata Containers (lightweight microVMs)",
        "Running containers with `--cap-add=ALL`",
        "Disabling seccomp profiles"
      ],
      correct: 1,
      explanation: "Standard containers share the host Linux kernel. Sandboxed runtimes like gVisor (intercepting syscalls in user space) or Kata Containers (giving each Pod a dedicated lightweight VM kernel) add a strong isolation boundary."
    },
    {
      id: "m3-q2",
      domain: "Overview of Cloud Native Security",
      topic: "4Cs - Code Security",
      question: "Which practice belongs primarily to the 'Code' layer of the 4Cs of Cloud Native Security?",
      options: [
        "Enabling etcd encryption at rest",
        "Applying SAST (Static Application Security Testing), dependency scanning, and avoiding hardcoded secrets in source repositories",
        "Configuring VPC security groups",
        "Setting Kubelet `--authorization-mode=Webhook`"
      ],
      correct: 1,
      explanation: "The Code layer covers application source code, dependencies, TLS usage, port exposure, and static/dynamic code analysis (SAST/DAST) before code is packaged into a container."
    },
    {
      id: "m3-q3",
      domain: "Overview of Cloud Native Security",
      topic: "Linux Security Modules",
      question: "Which Linux Security Module (LSM) uses file-path-based Mandatory Access Control (MAC) profiles (commonly on Ubuntu/Debian nodes) to restrict container file, network, and capability access?",
      options: [
        "AppArmor",
        "iptables",
        "etcd",
        "CoreDNS"
      ],
      correct: 0,
      explanation: "AppArmor is a path-based LSM (default on Ubuntu/Debian), while SELinux is a label-based LSM (default on RHEL/Fedora). Both enforce Mandatory Access Control beyond standard Unix permissions."
    },
    {
      id: "m3-q4",
      domain: "Overview of Cloud Native Security",
      topic: "Registry Security",
      question: "Which feature of a private OCI container registry helps ensure that only authorized CI pipelines can push images and only authorized clusters can pull them?",
      options: [
        "Anonymous public pull access",
        "Role-based access control (RBAC) with scoped short-lived credentials or robot accounts, plus TLS and vulnerability blocking",
        "Storing images as unencrypted tarballs on NFS",
        "Allowing `:latest` tag overwrites by any developer"
      ],
      correct: 1,
      explanation: "Private registries should enforce TLS, RBAC (separating push/pull permissions with robot/workload accounts), and quarantine policies for images with critical CVEs."
    },

    // 2. Kubernetes Cluster Component Security (7 questions)
    {
      id: "m3-q5",
      domain: "Kubernetes Cluster Component Security",
      topic: "etcd TLS",
      question: "Which two flags on `etcd` (or `kube-apiserver` etcd client config) ensure both client-to-server and peer-to-peer etcd communication are mutually authenticated?",
      options: [
        "`--client-cert-auth=true` and `--peer-client-cert-auth=true`",
        "`--insecure-transport=true` and `--anonymous-auth=true`",
        "`--enable-pprof=true` and `--auto-tls=false`",
        "`--allow-privileged=true` and `--bind-address=0.0.0.0`"
      ],
      correct: 0,
      explanation: "`--client-cert-auth=true` enforces mTLS for clients (kube-apiserver) connecting to etcd, and `--peer-client-cert-auth=true` enforces mTLS between etcd cluster members."
    },
    {
      id: "m3-q6",
      domain: "Kubernetes Cluster Component Security",
      topic: "API Server TLS",
      question: "What happens if `kube-apiserver` is configured with `--kubelet-certificate-authority`?",
      options: [
        "kube-apiserver verifies the TLS certificate presented by each Kubelet when connecting to Kubelet (e.g., for `kubectl logs` or `kubectl exec`), preventing MITM attacks",
        "Kubelet is allowed to bypass RBAC",
        "Pods automatically receive Let's Encrypt certificates",
        "etcd stops requiring TLS"
      ],
      correct: 0,
      explanation: "Configuring `--kubelet-certificate-authority` ensures `kube-apiserver` validates the Kubelet's serving certificate rather than trusting it blindly over HTTPS."
    },
    {
      id: "m3-q7",
      domain: "Kubernetes Cluster Component Security",
      topic: "Kubelet Kernel Protection",
      question: "What does setting `protectKernelDefaults: true` in the Kubelet configuration do?",
      options: [
        "It prevents Kubelet from starting if host kernel sysctl parameters differ from Kubelet's expected secure defaults",
        "It encrypts all kernel modules on disk",
        "It disables seccomp for all Pods",
        "It allows Pods to modify host `sysctl` settings freely"
      ],
      correct: 0,
      explanation: "`protectKernelDefaults: true` instructs Kubelet to fail startup if the node's kernel parameters (like `vm.overcommit_memory` or `kernel.panic`) have been unexpectedly altered from safe defaults."
    },
    {
      id: "m3-q8",
      domain: "Kubernetes Cluster Component Security",
      topic: "CNI & Network Security",
      question: "Why might a cluster administrator choose an eBPF-based CNI plugin (such as Cilium) over a basic CNI that lacks NetworkPolicy support (such as basic Flannel)?",
      options: [
        "Basic Flannel does not enforce Kubernetes `NetworkPolicy` objects, whereas Cilium enforces L3/L4/L7 policies and provides deep network observability",
        "Flannel cannot assign IP addresses to Pods",
        "Cilium replaces `kube-apiserver`",
        "Flannel only works on Windows nodes"
      ],
      correct: 0,
      explanation: "Not all CNI plugins implement `NetworkPolicy` enforcement. Flannel alone provides overlay networking without NetworkPolicy enforcement, whereas Cilium or Calico enforce NetworkPolicies (and Cilium adds L7/eBPF observability)."
    },
    {
      id: "m3-q9",
      domain: "Kubernetes Cluster Component Security",
      topic: "Client Security (kubeconfig)",
      question: "Why should administrators avoid distributing a single shared `kubeconfig` containing static `client-certificate-data` with `cluster-admin` privileges to developers?",
      options: [
        "Static client certificates cannot be easily revoked individually without rotating the cluster CA or using CRLs, and sharing `cluster-admin` violates least privilege and auditability",
        "kubeconfig files expire every 5 minutes",
        "kubectl cannot parse client certificates",
        "ClusterRoles do not apply to client certificates"
      ],
      correct: 0,
      explanation: "Kubernetes has no built-in revocation list for X.509 client certificates. Using OIDC with short-lived tokens and individual user/group RBAC bindings ensures auditability and immediate offboarding."
    },
    {
      id: "m3-q10",
      domain: "Kubernetes Cluster Component Security",
      topic: "Control Plane Bind Address",
      question: "Why should `kube-controller-manager` and `kube-scheduler` be bound to `127.0.0.1` (`--bind-address=127.0.0.1`) rather than `0.0.0.0` when running on control plane nodes?",
      options: [
        "To restrict their health/metrics endpoints to localhost so external network attackers cannot probe or scrape them",
        "Because they communicate with Pods over loopback only",
        "To disable TLS on `kube-apiserver`",
        "To allow worker nodes to schedule Pods directly"
      ],
      correct: 0,
      explanation: "Binding `kube-controller-manager` and `kube-scheduler` to `127.0.0.1` prevents unnecessary network exposure of their HTTP/HTTPS ports on external interfaces."
    },
    {
      id: "m3-q11",
      domain: "Kubernetes Cluster Component Security",
      topic: "Node Authorization",
      question: "What is the purpose of the `Node` authorization mode (`--authorization-mode=Node,RBAC`)?",
      options: [
        "It allows any Pod to read all Nodes",
        "It specifically authorizes API requests made by Kubelets (e.g., reading Services, Endpoints, Nodes, and only Secrets/ConfigMaps bound to Pods scheduled on that Kubelet's node)",
        "It grants `cluster-admin` to every worker node",
        "It replaces TLS certificates on worker nodes"
      ],
      correct: 1,
      explanation: "The `Node` authorizer scopes each Kubelet's read access to only the Secrets, ConfigMaps, and PersistentVolumes used by Pods currently scheduled on that specific node."
    },

    // 3. Kubernetes Security Fundamentals (7 questions)
    {
      id: "m3-q12",
      domain: "Kubernetes Security Fundamentals",
      topic: "Pod Security Context",
      question: "Which combination of `securityContext` fields prevents a container from writing to its root filesystem while still allowing an app to write temporary cache files to `/tmp`?",
      options: [
        "`readOnlyRootFilesystem: true` paired with an `emptyDir` volume mounted at `/tmp`",
        "`privileged: true` paired with a `hostPath` volume",
        "`allowPrivilegeEscalation: true` paired with `runAsUser: 0`",
        "`hostPID: true` paired with `readOnlyRootFilesystem: false`"
      ],
      correct: 0,
      explanation: "`readOnlyRootFilesystem: true` makes the container image filesystem immutable at runtime, preventing attackers from dropping binaries or modifying app files, while a writable `emptyDir` at `/tmp` (ideally with `sizeLimit`) supports legitimate temp writes."
    },
    {
      id: "m3-q13",
      domain: "Kubernetes Security Fundamentals",
      topic: "RBAC Aggregation",
      question: "What happens if you grant a user `get` and `list` permissions on `secrets` at the cluster level via a `ClusterRoleBinding`?",
      options: [
        "They can only read Secrets in the `default` namespace",
        "They can read every Secret in every namespace in the cluster (including `kube-system` and third-party operator credentials)",
        "They can only read Secret names, not their data",
        "RBAC blocks `ClusterRoleBindings` for Secrets"
      ],
      correct: 1,
      explanation: "A `ClusterRoleBinding` applies across all namespaces. Granting `get`/`list` on `secrets` cluster-wide effectively exposes every credential in the cluster."
    },
    {
      id: "m3-q14",
      domain: "Kubernetes Security Fundamentals",
      topic: "NetworkPolicy Egress & DNS",
      question: "When you apply a default-deny Egress `NetworkPolicy` to a namespace, why do Pods often suddenly fail to connect to Services by name even after you allow traffic to the target Pod's IP/port?",
      options: [
        "Because `kube-proxy` stops working",
        "Because egress to CoreDNS (UDP/TCP port 53 in `kube-system`) was also blocked by the default-deny policy and must be explicitly allowed",
        "Because NetworkPolicies encrypt DNS packets",
        "Because Services require `hostNetwork: true`"
      ],
      correct: 1,
      explanation: "A default-deny Egress policy blocks ALL outbound traffic, including DNS queries to CoreDNS on port 53. You must explicitly allow egress to `kube-system` / `k8s-app: kube-dns` on UDP/TCP port 53."
    },
    {
      id: "m3-q15",
      domain: "Kubernetes Security Fundamentals",
      topic: "Audit Logging Best Practices",
      question: "In a Kubernetes `AuditPolicy`, why should `secrets` and `tokenreviews` typically be logged at the `Metadata` level rather than `RequestResponse`?",
      options: [
        "Because `RequestResponse` is not supported for `secrets`",
        "Because `RequestResponse` would write plaintext Secret values and authentication tokens into the audit log files",
        "Because `Metadata` level encrypts the audit log",
        "Because `Metadata` level blocks unauthorized Secret access"
      ],
      correct: 1,
      explanation: "Logging `secrets` at `Request` or `RequestResponse` level records the full JSON/YAML payload—including sensitive Secret data—into your log pipeline. Using `Metadata` records who accessed which Secret and when without leaking its contents."
    },
    {
      id: "m3-q16",
      domain: "Kubernetes Security Fundamentals",
      topic: "ImagePullSecrets",
      question: "What is the purpose of `imagePullSecrets` on a Pod or ServiceAccount?",
      options: [
        "To encrypt the container image layers inside etcd",
        "To provide registry authentication credentials (`kubernetes.io/dockerconfigjson`) so the Kubelet can pull images from a private container registry",
        "To verify Cosign signatures on container images",
        "To pass database passwords into the container environment"
      ],
      correct: 1,
      explanation: "`imagePullSecrets` references a Secret of type `kubernetes.io/dockerconfigjson` containing registry credentials used by the Kubelet to pull private images."
    },
    {
      id: "m3-q17",
      domain: "Kubernetes Security Fundamentals",
      topic: "RBAC Impersonation",
      question: "Which RBAC verb allows a subject (such as an authentication proxy or admin debugging tool) to act as another user, group, or ServiceAccount when making API requests?",
      options: [
        "`sudo`",
        "`impersonate`",
        "`assume`",
        "`delegate`"
      ],
      correct: 1,
      explanation: "The `impersonate` verb on `users`, `groups`, or `serviceaccounts` allows a caller to set `Impersonate-User` / `Impersonate-Group` headers. It is a highly sensitive permission that should be tightly restricted."
    },
    {
      id: "m3-q18",
      domain: "Kubernetes Security Fundamentals",
      topic: "Pod Security Standards - Baseline",
      question: "Which of the following is disallowed by the `Baseline` Pod Security Standard?",
      options: [
        "Running a container as UID 1000",
        "Using `hostNetwork: true`, `hostPID: true`, or `hostIPC: true`",
        "Mounting a `ConfigMap` volume",
        "Omitting `readOnlyRootFilesystem: true`"
      ],
      correct: 1,
      explanation: "The `Baseline` standard blocks known privilege escalations including `privileged: true`, host namespaces (`hostNetwork`, `hostPID`, `hostIPC`), `hostPath` volumes, and dangerous capabilities."
    },

    // 4. Kubernetes Threat Model (5 questions)
    {
      id: "m3-q19",
      domain: "Kubernetes Threat Model",
      topic: "Data Flow & Control Plane Exposure",
      question: "Exposing the Kubernetes API server (`kube-apiserver`) to the public internet without IP allowlists or VPN/private-link restrictions increases the risk of:",
      options: [
        "Increased CoreDNS latency between Pods",
        "Credential stuffing, exploitation of zero-day API server CVEs, and unauthorized access if any kubeconfig or ServiceAccount token leaks",
        "Containers losing their `emptyDir` data",
        "Kubelet failing to pull public images"
      ],
      correct: 1,
      explanation: "Restricting `kube-apiserver` network access (private endpoints, VPN, or strict CIDR allowlists) minimizes the exposure of authentication endpoints and API server vulnerabilities."
    },
    {
      id: "m3-q20",
      domain: "Kubernetes Threat Model",
      topic: "Lateral Movement via Secrets",
      question: "Why is it dangerous to run multiple unrelated applications in the same Kubernetes namespace using the `default` ServiceAccount?",
      options: [
        "The `default` ServiceAccount automatically has `cluster-admin`",
        "If any RBAC permissions are granted to `default`, every Pod in that namespace inherits them, and any compromised Pod can access shared namespace resources",
        "Pods in the same namespace cannot communicate with each other",
        "Kubernetes limits each namespace to 10 Pods"
      ],
      correct: 1,
      explanation: "Each workload should have its own dedicated ServiceAccount with minimal RBAC permissions, and distinct applications/tenants should be separated into distinct namespaces."
    },
    {
      id: "m3-q21",
      domain: "Kubernetes Threat Model",
      topic: "Supply Chain Attack",
      question: "A developer adds a public Helm chart from an unverified repository without inspecting its templates or image digests. Which threat category does this primarily represent?",
      options: [
        "Denial of Service via ResourceQuota",
        "Supply Chain / Untrusted Artifact Compromise (malicious code execution via third-party manifests/images)",
        "Physical hardware tampering",
        "TLS certificate expiration"
      ],
      correct: 1,
      explanation: "Unverified third-party Helm charts or container images can contain backdoored images, overly broad ClusterRoleBindings, or malicious post-install hooks."
    },
    {
      id: "m3-q22",
      domain: "Kubernetes Threat Model",
      topic: "hostPath Volume Abuse",
      question: "How can an attacker with a Pod that mounts `hostPath: /` (or `/etc`, `/var/log`) escalate privileges on the worker node?",
      options: [
        "They can read node kubelet/bootstrap credentials, inspect other containers' logs/secrets on disk, or write cron jobs/SSH keys to the host filesystem",
        "They can only read files inside their own container image",
        "They can bypass `kube-scheduler`",
        "They can encrypt etcd remotely"
      ],
      correct: 0,
      explanation: "Mounting sensitive host directories via `hostPath` breaks container filesystem isolation, allowing reads of node credentials (`/var/lib/kubelet`, `/etc/kubernetes`) or host persistence if writable."
    },
    {
      id: "m3-q23",
      domain: "Kubernetes Threat Model",
      topic: "kubectl exec & Port-Forwarding",
      question: "In RBAC, why should `pods/exec` and `pods/portforward` permissions be tightly restricted in production namespaces?",
      options: [
        "They allow users to delete the entire namespace",
        "`pods/exec` grants interactive shell access inside running containers (and access to their mounted secrets/tokens), while `pods/portforward` bypasses Ingress/Service controls to reach internal ports",
        "They disable Pod Security Admission",
        "They restart the Kubelet on the node"
      ],
      correct: 1,
      explanation: "`pods/exec` and `pods/attach` let users run arbitrary commands inside a Pod (stealing its environment/secrets), and `pods/portforward` tunnels directly to Pod ports bypassing edge controls."
    },

    // 5. Platform Security (5 questions)
    {
      id: "m3-q24",
      domain: "Platform Security",
      topic: "Admission Webhook Failure Policy",
      question: "When configuring a security-critical `ValidatingWebhookConfiguration` (such as image signature verification), what is the security trade-off of `failurePolicy: Ignore` vs `failurePolicy: Fail`?",
      options: [
        "`Ignore` rejects all Pods when the webhook is down; `Fail` allows them",
        "`Ignore` fails open (allowing unverified Pods if the webhook is unreachable), whereas `Fail` fails closed (blocking Pod creation if the webhook is down, prioritizing security over availability)",
        "Both behave identically",
        "`Fail` deletes the webhook automatically on timeout"
      ],
      correct: 1,
      explanation: "`failurePolicy: Fail` (fail-closed) prevents attackers from bypassing admission controls by DoS-ing the webhook, though it requires high-availability webhook replicas and `namespaceSelector` exclusions for `kube-system` to avoid deadlocks."
    },
    {
      id: "m3-q25",
      domain: "Platform Security",
      topic: "SPIFFE / SPIRE Workload Identity",
      question: "What problem does SPIFFE (Secure Production Identity Framework for Everyone) solve in cloud-native platforms?",
      options: [
        "It replaces Linux cgroups",
        "It provides a standardized, cryptographic workload identity (SVID - X.509 or JWT) independent of IP addresses, enabling zero-trust mTLS across heterogeneous clusters and clouds",
        "It scans Dockerfiles for syntax errors",
        "It manages Kubernetes PersistentVolumeClaims"
      ],
      correct: 1,
      explanation: "In dynamic cloud-native environments, Pod IPs change constantly. SPIFFE/SPIRE issues short-lived cryptographic identities (SVIDs) tied to workload attestation rather than static IPs or long-lived secrets."
    },
    {
      id: "m3-q26",
      domain: "Platform Security",
      topic: "GitOps Security",
      question: "How does a GitOps deployment model (e.g., Argo CD or Flux) improve Kubernetes cluster security?",
      options: [
        "By giving every developer `cluster-admin` `kubectl` access",
        "By using pull-based reconciliation from a version-controlled, peer-reviewed Git repository—eliminating the need to expose cluster admin credentials to external CI runners",
        "By storing unencrypted Secrets in public GitHub repositories",
        "By disabling admission controllers"
      ],
      correct: 1,
      explanation: "GitOps provides an immutable audit trail in Git (PR reviews, signed commits) and keeps cluster-write credentials inside the cluster via a pull-based controller rather than pushing from external CI."
    },
    {
      id: "m3-q27",
      domain: "Platform Security",
      topic: "Observability & Audit",
      question: "Which two telemetry sources are most valuable together for detecting and investigating a Kubernetes security incident?",
      options: [
        "Kubernetes API Audit Logs (who did what via the API) and Runtime Syscall/eBPF events (what processes/files/sockets ran inside containers)",
        "Only CPU utilization graphs",
        "Only `kubectl version` output",
        "Browser cookies and CSS stylesheets"
      ],
      correct: 0,
      explanation: "API Audit Logs capture control-plane actions (e.g., `kubectl exec`, Secret reads, Role changes), while eBPF/syscall runtime monitoring (e.g., Falco, Tetragon) captures in-container process, file, and network activity."
    },
    {
      id: "m3-q28",
      domain: "Platform Security",
      topic: "Image Provenance",
      question: "What is 'build provenance' (e.g., an in-toto / SLSA provenance attestation) attached to a container image?",
      options: [
        "The Dockerfile's file size",
        "Verifiable metadata signed by the build system describing where, when, and from which source commit/inputs the image was built",
        "The list of Kubernetes namespaces allowed to run the image",
        "The image's compression ratio"
      ],
      correct: 1,
      explanation: "Provenance attestations cryptographically link a binary/container image back to its exact source repository, commit SHA, build script, and trusted builder."
    },

    // 6. Compliance and Security Frameworks (2 questions)
    {
      id: "m3-q29",
      domain: "Compliance and Security Frameworks",
      topic: "MITRE ATT&CK for Containers",
      question: "In the MITRE ATT&CK Matrix for Containers, which tactic describes an attacker breaking out of a container to gain access to the underlying host OS?",
      options: [
        "Initial Access",
        "Privilege Escalation (specifically 'Escape to Host')",
        "Collection",
        "Impact"
      ],
      correct: 1,
      explanation: "'Escape to Host' (T1611) is a key technique under the Privilege Escalation tactic in MITRE ATT&CK for Containers."
    },
    {
      id: "m3-q30",
      domain: "Compliance and Security Frameworks",
      topic: "Policy-as-Code Compliance",
      question: "How does Policy-as-Code (e.g., OPA/Rego, Kyverno) support continuous compliance in Kubernetes?",
      options: [
        "It replaces the need for any security testing",
        "It codifies compliance requirements (like CIS or PCI-DSS rules) into versioned, testable policies that automatically audit or block non-compliant manifests in CI and at admission",
        "It automatically pays compliance audit fees",
        "It disables Kubernetes audit logs to save disk space"
      ],
      correct: 1,
      explanation: "Policy-as-Code turns manual spreadsheet checklists into automated, version-controlled checks enforced both in CI/CD pipelines (shift-left) and at Kubernetes admission time."
    }
  ]
});
