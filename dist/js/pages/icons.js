(() => {
  // ombri:icons
  var ICONS = [["accessibility", ["disability", "disabled", "dda", "wheelchair"]], ["activity", ["pulse", "action", "motion", "movement", "exercise", "fitness", "healthcare", "heart rate monitor"]], ["alarm-clock", ["clock", "time", "hour", "minute", "second", "timestamp", "timer", "duration"]], ["align-center", []], ["align-left", []], ["align-right", []], ["archive", ["index", "backup", "box", "storage", "records"]], ["arrow-down", ["direction", "movement", "vertical", "downward", "downwards", "south", "descend", "page down"]], ["arrow-down-left", ["direction", "movement", "diagonal", "southwest", "south-west", "south west"]], ["arrow-down-right", ["direction", "movement", "diagonal", "southeast", "south-east", "south east"]], ["arrow-down-to-line", ["direction", "movement", "vertical", "downward", "downwards", "south", "descend", "page down"]], ["arrow-down-wide-narrow", ["direction", "movement", "vertical", "downward", "downwards", "south", "descend", "page down"]], ["arrow-left", ["direction", "movement", "horizontal", "leftward", "leftwards", "west", "navigation", "preceding"]], ["arrow-left-right", ["direction", "movement", "horizontal", "leftward", "leftwards", "west", "rightward", "rightwards"]], ["arrow-right", ["direction", "movement", "horizontal", "rightward", "rightwards", "east", "navigation", "following"]], ["arrow-right-left", ["direction", "movement", "horizontal", "rightward", "rightwards", "east", "leftward", "leftwards"]], ["arrow-up", ["direction", "movement", "vertical", "upward", "upwards", "north", "ascend", "page up"]], ["arrow-up-down", ["direction", "movement", "vertical", "upward", "upwards", "north", "ascend", "page up"]], ["arrow-up-right", ["direction", "movement", "diagonal", "northeast", "north-east", "north east"]], ["at-sign", ["alphabet", "character", "text", "font", "typography", "mention", "at", "email"]], ["audio-lines", ["graphic equaliser", "sound", "noise", "listen", "hearing", "hertz", "frequency", "wavelength"]], ["badge-check", ["seal", "emblem", "rosette", "insignia", "sticker", "stamp", "label", "award"]], ["badge-percent", ["seal", "emblem", "rosette", "insignia", "sticker", "stamp", "label", "award"]], ["ban", ["cancel", "no", "stop", "forbidden", "prohibited", "error", "incorrect", "mistake"]], ["banknote", ["currency", "money", "payment", "bill", "cash", "funds", "transaction", "finance"]], ["bath", ["amenities", "services", "bathroom", "shower"]], ["bell", ["alarm", "notification", "sound", "reminder"]], ["bell-off", ["alarm", "notification", "sound", "reminder", "off", "disable", "hide", "restricted"]], ["bell-ring", ["alarm", "notification", "sound", "reminder"]], ["bold", []], ["book-open", ["reading", "paperback", "booklet", "magazine", "leaflet", "pamphlet", "tome", "library"]], ["bookmark", ["save", "favorite", "favourite", "mark", "label", "attachment", "file", "stick"]], ["boxes", ["cubes", "packages", "parts", "group", "units", "collection", "cluster", "geometry"]], ["braces", ["json", "code", "token", "curly brackets", "curly braces", "data", "{", "}"]], ["briefcase", ["work", "bag", "baggage", "folder", "job", "career", "employment", "hiring"]], ["briefcase-business", ["work", "bag", "baggage", "folder", "job", "career", "employment", "hiring"]], ["building-2", []], ["cake", ["birthday", "birthdate", "celebration", "party", "surprise", "gateaux", "dessert", "fondant"]], ["calculator", ["count", "calculating machine", "budget"]], ["calendar", ["day", "date", "month", "year", "timestamp", "event", "birthday", "birthdate"]], ["calendar-check", ["day", "date", "month", "year", "timestamp", "event", "birthday", "birthdate"]], ["calendar-clock", ["day", "date", "month", "year", "timestamp", "event", "birthday", "birthdate"]], ["calendar-days", ["day", "date", "month", "year", "timestamp", "event", "birthday", "birthdate"]], ["calendar-plus", ["day", "date", "month", "year", "timestamp", "event", "birthday", "birthdate"]], ["camera", ["photography", "lens", "focus", "capture", "shot", "visual", "image", "device"]], ["captions", ["text", "typography", "typesetting", "formatting", "writing", "lines", "paragraph", "closed captions"]], ["chart-bar", ["diagram", "graph", "visualization", "data", "analytics", "analysis", "statistics", "presentation"]], ["chart-column", ["diagram", "graph", "visualization", "data", "analytics", "analysis", "statistics", "presentation"]], ["chart-line", ["diagram", "graph", "visualization", "data", "analytics", "analysis", "statistics", "presentation"]], ["chart-pie", ["diagram", "graph", "visualization", "data", "analytics", "analysis", "statistics", "presentation"]], ["check", ["checkmark", "done", "completed", "finished", "successful", "confirmed", "verified", "validated"]], ["check-check", ["checkmark", "done", "completed", "finished", "successful", "confirmed", "verified", "validated"]], ["chevron-down", ["direction", "movement", "vertical", "downward", "downwards", "south", "descend", "page down"]], ["chevron-left", ["direction", "movement", "horizontal", "leftward", "leftwards", "west", "navigation", "preceding"]], ["chevron-right", ["direction", "movement", "horizontal", "rightward", "rightwards", "east", "navigation", "following"]], ["chevron-up", ["direction", "movement", "vertical", "upward", "upwards", "north", "ascend", "page up"]], ["chevrons-down-up", ["direction", "movement", "vertical", "downward", "downwards", "south", "descend", "page down"]], ["chevrons-left", ["direction", "movement", "horizontal", "leftward", "leftwards", "west", "navigation", "initial"]], ["chevrons-right", ["direction", "movement", "horizontal", "rightward", "rightwards", "east", "navigation", "final"]], ["chevrons-up-down", ["direction", "movement", "vertical", "upward", "upwards", "north", "ascend", "page up"]], ["circle", ["off", "zero", "record", "shape"]], ["circle-alert", []], ["circle-arrow-up", ["direction", "movement", "vertical", "upward", "upwards", "north", "ascend", "page up"]], ["circle-check", ["checkmark", "done", "completed", "finished", "successful", "confirmed", "verified", "validated"]], ["circle-check-big", ["checkmark", "done", "completed", "finished", "successful", "confirmed", "verified", "validated"]], ["circle-dollar-sign", ["currency", "money", "cash", "banknote", "funds", "finance", "payment", "balance"]], ["circle-dot", ["pending", "progress", "issue", "code", "coding", "version control", "choices", "multiple choice"]], ["circle-help", []], ["circle-off", ["off", "disable", "hide", "restricted", "turn off", "block", "/", "cancel"]], ["circle-pause", ["suspend", "hold", "halt", "wait", "freeze", "stop", "break", "interruption"]], ["circle-user", ["user", "people", "identity", "individual", "personal", "person", "account", "contact"]], ["circle-x", ["x", "remove", "delete", "cancel", "clear", "close", "discard", "dismiss"]], ["clipboard-check", ["copy", "paste", "checkmark", "done", "completed", "finished", "successful", "confirmed"]], ["clock", ["clock", "time", "hour", "minute", "second", "timestamp", "timer", "duration"]], ["clock-3", ["clock", "time", "hour", "minute", "second", "timestamp", "timer", "duration"]], ["cloud-check", ["checkmark", "done", "completed", "finished", "successful", "confirmed", "verified", "validated"]], ["cloud-upload", ["file", "deploy", "deployment"]], ["code", ["coding", "programming", "development", "developer", "dev", "source", "html", "xml"]], ["coffee", ["drink", "cup", "mug", "tea", "cafe", "hot", "beverage"]], ["columns-3", ["lines", "list", "queue", "preview", "parallel", "series", "split", "vertical"]], ["component", ["design", "element", "group", "module", "part", "symbol"]], ["contact", ["user", "person", "family", "friend", "acquaintance", "listing", "networking"]], ["copy", ["clone", "duplicate", "multiple"]], ["corner-down-left", ["direction", "movement", "vertical", "downward", "downwards", "south", "descend", "page down"]], ["corner-down-right", ["direction", "movement", "vertical", "downward", "downwards", "south", "descend", "page down"]], ["corner-up-left", ["direction", "movement", "vertical", "upward", "upwards", "north", "ascend", "page up"]], ["credit-card", ["bank", "purchase", "payment", "cc", "cashier", "merchant", "banking", "wallet"]], ["crosshair", ["aim", "target"]], ["database", ["storage", "memory", "container", "tin", "pot", "bytes", "servers", "sql"]], ["download", ["import", "export", "save", "pull", "install", "installation"]], ["ellipsis", ["et cetera", "etc", "loader", "loading", "progress", "pending", "throbber", "menu"]], ["eraser", ["minus", "remove", "delete", "cancel", "erase", "subtract", "reduce", "clear"]], ["external-link", ["outbound", "open", "share", "redirect"]], ["eye", ["view", "watch", "see", "show", "expose", "reveal", "display", "visible"]], ["eye-off", ["view", "watch", "see", "show", "expose", "reveal", "display", "visible"]], ["file", ["document"]], ["file-archive", ["document", "zip", "package", "archive"]], ["file-clock", ["document", "clock", "time", "hour", "minute", "second", "timestamp", "timer"]], ["file-code", ["document", "coding", "programming", "development", "developer", "dev", "script", "gist"]], ["file-down", ["document", "import", "export", "save", "pull", "install", "installation", "direction"]], ["file-image", ["document", "image", "graphics", "photo", "picture"]], ["file-json", []], ["file-pen", ["document", "edit", "modify", "update", "revise", "amend", "create", "change"]], ["file-pen-line", ["document", "edit", "modify", "update", "revise", "amend", "create", "change"]], ["file-spreadsheet", ["document", "spreadsheet", "sheet", "table", "csv", "xls", "xlsx", "excel"]], ["file-text", ["document", "text", "typography", "typesetting", "formatting", "writing", "lines", "paragraph"]], ["file-type", ["document", "alphabet", "character", "text", "font", "typography", "type"]], ["file-video", []], ["files", ["multiple", "copy", "documents"]], ["film", ["movie", "video", "reel", "camera", "cinema", "entertainment"]], ["flag", ["report", "marker", "notification", "warning", "milestone", "goal", "notice", "signal"]], ["flame", ["heat", "burn", "light", "glow", "ignite", "passion", "ember", "fire"]], ["flower", ["sustainability", "nature", "plant", "spring"]], ["flower-2", ["sustainability", "nature", "plant", "spring"]], ["folder", ["directory"]], ["folder-input", ["directory", "import", "export"]], ["folder-kanban", ["directory", "projects", "manage", "overview", "board", "tickets", "issues", "roadmap"]], ["folder-open", ["directory"]], ["folder-plus", ["directory", "plus", "add", "new", "create", "+", "increase", "increment"]], ["folder-tree", ["directory", "tree", "browser"]], ["forward", ["send", "share", "email", "redirect"]], ["gauge", ["dashboard", "dial", "meter", "speed", "pressure", "measure", "level"]], ["gem", ["diamond", "crystal", "ruby", "jewellery", "price", "special", "present", "gift"]], ["gift", ["present", "box", "birthday", "party"]], ["git-commit-vertical", ["code", "version control", "waypoint", "stop", "station"]], ["globe", ["world", "browser", "language", "translate", "location", "country", "coverage", "publish"]], ["graduation-cap", ["school", "university", "learn", "study", "mortarboard", "education", "ceremony", "academic"]], ["grip-horizontal", ["grab", "dots", "handle", "move", "drag"]], ["grip-vertical", ["grab", "dots", "handle", "move", "drag"]], ["hand", ["wave", "move", "mouse", "grab", "welcome", "hello", "hi", "greeting"]], ["handshake", ["agreement", "partnership", "deal", "business", "assistance", "cooperation", "friendship", "union"]], ["hard-drive", ["computer", "server", "memory", "data", "ssd", "disk", "hard disk", "storage"]], ["hash", ["hashtag", "number", "pound"]], ["heading", []], ["headset", ["music", "audio", "sound", "gaming", "headphones", "headset", "call", "center"]], ["heart", ["favorite", "favourite", "like", "love", "save", "wishlist", "reaction", "health"]], ["heart-pulse", ["heartbeat", "pulse", "health", "medical", "blood pressure", "cardiac", "systole", "diastole"]], ["history", []], ["hourglass", ["clock", "time", "hour", "minute", "second", "timestamp", "timer", "duration"]], ["house", ["home", "living", "building", "residence", "architecture", "homepage"]], ["image", ["picture", "photo"]], ["image-plus", ["picture", "photo", "plus", "add", "new", "create", "+", "increase"]], ["image-up", ["picture", "photo", "direction", "movement", "vertical", "upward", "upwards", "north"]], ["images", ["picture", "photo", "multiple", "copy", "gallery", "album", "collection", "slideshow"]], ["inbox", ["email"]], ["infinity", ["unlimited", "forever", "loop", "math", "ci/cd", "cicd", "devops", "pipeline"]], ["info", ["alphabet", "character", "text", "font", "typography", "about", "advice", "clue"]], ["italic", ["alphabet", "character", "text", "font", "typography", "oblique", "format"]], ["kanban", ["projects", "manage", "overview", "board", "tickets", "issues", "roadmap", "plan"]], ["key-round", ["key", "password", "security", "secure", "keychain", "key ring", "access", "credentials"]], ["keyboard", ["layout", "spell", "settings", "mouse"]], ["lamp", ["lighting", "household", "home", "furniture"]], ["landmark", ["bank", "building", "capitol", "finance", "money", "museum", "art gallery", "hall"]], ["languages", ["alphabet", "character", "text", "font", "typography", "translate"]], ["laptop", ["computer", "screen", "remote"]], ["layers", ["stack", "pile", "pages", "sheets", "paperwork", "copies", "copy"]], ["layout-dashboard", ["masonry", "brick"]], ["layout-grid", ["app", "home", "start", "apps", "menu", "block", "applications", "collection"]], ["layout-panel-left", ["position", "placement", "left", "left edge", "leftmost", "left side", "horizontal", "inline"]], ["layout-template", ["window", "webpage", "block", "section"]], ["life-buoy", ["preserver", "life belt", "lifesaver", "help", "rescue", "ship", "ring", "raft"]], ["link", ["chain", "url", "www", "http", "https", "website"]], ["list", ["text", "typography", "typesetting", "formatting", "writing", "lines", "paragraph", "options"]], ["list-checks", ["text", "typography", "typesetting", "formatting", "writing", "lines", "paragraph", "checkmark"]], ["list-filter", ["text", "typography", "typesetting", "formatting", "writing", "lines", "paragraph", "options"]], ["list-ordered", ["text", "typography", "typesetting", "formatting", "writing", "lines", "paragraph", "digit"]], ["list-tree", ["text", "typography", "typesetting", "formatting", "writing", "lines", "paragraph", "tree"]], ["lock", ["lock", "padlock", "private", "privacy", "protection", "password", "secure", "security"]], ["lock-keyhole", ["lock", "padlock", "private", "privacy", "protection", "password", "secure", "security"]], ["lock-keyhole-open", ["lock", "padlock", "private", "privacy", "protection", "password", "secure", "security"]], ["log-in", ["sign in", "arrow", "enter", "auth"]], ["log-out", ["sign out", "arrow", "exit", "auth", "quit"]], ["mail", ["email", "message", "letter", "unread"]], ["mail-check", ["email", "message", "letter", "unread", "checkmark", "done", "completed", "finished"]], ["mail-open", ["email", "message", "letter", "unread", "read"]], ["mail-plus", ["email", "message", "letter", "unread", "plus", "add", "new", "create"]], ["mail-x", ["email", "message", "letter", "unread", "x", "remove", "delete", "cancel"]], ["map", ["location", "navigation", "travel"]], ["map-pin", ["location", "waypoint", "marker", "drop"]], ["maximize", ["fullscreen", "expand", "unfold", "dashed"]], ["maximize-2", ["fullscreen", "expand", "unfold", "dashed", "arrows"]], ["megaphone", ["advertisement", "announcement", "attention", "alert", "loudspeaker", "megaphone", "notification"]], ["menu", ["bars", "navigation", "hamburger", "options"]], ["merge", ["combine", "join", "unite"]], ["message-circle", ["comment", "chat", "conversation", "dialog", "feedback", "speech bubble"]], ["message-square", ["comment", "chat", "conversation", "dialog", "feedback", "speech bubble"]], ["message-square-text", ["comment", "chat", "conversation", "dialog", "feedback", "speech bubble", "text", "typography"]], ["mic", ["record", "sound", "listen", "radio", "podcast", "microphone"]], ["milestone", ["signpost", "direction", "right", "east", "forward", "version control", "waypoint"]], ["minimize", ["collapse", "fold", "exit fullscreen", "close", "shrink"]], ["minimize-2", ["collapse", "fold", "exit fullscreen", "close", "shrink", "arrows"]], ["minus", ["minus", "remove", "delete", "cancel", "erase", "subtract", "reduce", "clear"]], ["monitor", ["tv", "computer", "desktop", "screen", "display", "external display", "screen sharing", "virtual machine"]], ["moon", ["dark", "night"]], ["mouse-pointer-2", ["click", "select"]], ["mouse-pointer-click", ["click", "select"]], ["music", []], ["octagon-x", ["x", "remove", "delete", "cancel", "clear", "close", "discard", "dismiss"]], ["package", ["box", "container", "storage", "sealed", "delivery", "undelivered", "unopened", "packed"]], ["package-check", ["box", "container", "storage", "sealed", "delivery", "undelivered", "unopened", "packed"]], ["package-plus", ["box", "container", "storage", "sealed", "delivery", "undelivered", "unopened", "packed"]], ["palette", ["colors", "colours", "theme", "scheme", "paint", "watercolor", "watercolour", "artist"]], ["panel-left", ["position", "placement", "left", "left edge", "leftmost", "left side", "horizontal", "inline"]], ["panel-top", ["position", "placement", "top", "topmost", "top edge", "upper edge", "upper", "above"]], ["panels-top-left", ["position", "placement", "top", "topmost", "top edge", "upper edge", "upper", "above"]], ["paperclip", ["attachment", "file"]], ["party-popper", ["emoji", "congratulations", "celebration", "party", "tada", "\u{1F389}", "\u{1F38A}", "excitement"]], ["pause", ["suspend", "hold", "halt", "wait", "freeze", "stop", "break", "interruption"]], ["pen-line", ["edit", "modify", "update", "revise", "amend", "create", "change", "write"]], ["pencil", ["edit", "modify", "update", "revise", "amend", "create", "change", "write"]], ["percent", ["discount", "sale", "offer", "deal", "markdown", "savings", "reduction", "rate"]], ["phone", ["call"]], ["phone-call", ["ring"]], ["phone-off", ["call", "off", "disable", "hide", "restricted", "turn off", "block", "/"]], ["picture-in-picture-2", ["display", "play", "video", "pop out", "always on top", "window", "inset", "multitask"]], ["piggy-bank", ["money", "savings", "budget"]], ["pin", ["save", "map", "lock", "fix"]], ["pin-off", ["save", "map", "lock", "fix", "off", "disable", "hide", "restricted"]], ["pipette", ["eye dropper", "color picker", "lab", "chemistry"]], ["plane", ["plane", "trip", "airplane"]], ["play", ["start", "run", "running", "execute", "launch", "resume", "preview", "begin"]], ["plug", ["electricity", "energy", "electronics", "socket", "outlet", "power", "voltage", "current"]], ["plus", ["plus", "add", "new", "create", "+", "increase", "increment", "extra"]], ["presentation", ["screen", "whiteboard", "marker pens", "markers", "blackboard", "chalk", "easel", "school"]], ["printer", ["fax", "office", "device"]], ["puzzle", ["component", "module", "part", "piece"]], ["quote", ["quotation"]], ["radio", ["signal", "broadcast", "connectivity", "live", "frequency"]], ["receipt", ["bill", "voucher", "slip", "check", "counterfoil", "currency", "dollar", "usd"]], ["receipt-text", ["bill", "voucher", "slip", "check", "counterfoil", "currency", "dollar", "usd"]], ["redo-2", ["undo", "rerun", "history"]], ["refresh-cw", ["synchronize", "synchronise", "refresh", "reload", "update", "reconnect", "retry", "renew"]], ["remove-formatting", ["alphabet", "character", "text", "font", "typography", "minus", "remove", "delete"]], ["repeat", ["loop", "arrows"]], ["repeat-2", ["loop", "arrows", "retweet", "repost", "share", "repeat"]], ["reply", ["email"]], ["reply-all", ["email"]], ["rocket", ["release", "boost", "launch", "space", "version", "deploy", "deployment"]], ["rotate-ccw", ["arrow", "left", "counter-clockwise", "restart", "reload", "rerun", "refresh", "backup"]], ["rows-2", ["lines", "list", "queue", "preview", "panel", "paragraphs", "parallel", "series"]], ["rows-3", ["lines", "list", "queue", "preview", "paragraphs", "parallel", "series", "split"]], ["rows-4", ["lines", "list", "queue", "preview", "paragraphs", "parallel", "series", "split"]], ["rss", ["feed", "subscribe", "news", "updates", "notifications", "content", "blog", "articles"]], ["ruler", ["measurements", "centimeters", "cm", "millimeters", "mm", "metre", "foot", "feet"]], ["save", ["floppy disk"]], ["scale", ["balance", "legal", "license", "right", "rule", "law", "justice", "weight"]], ["search", ["search", "magnifier", "scan", "scanning", "browsing", "finding", "find", "lookup"]], ["search-x", ["search", "magnifier", "scan", "scanning", "browsing", "finding", "find", "lookup"]], ["send", ["email", "message", "mail", "paper airplane", "paper aeroplane", "submit", "invite", "invitation"]], ["send-horizontal", ["email", "message", "mail", "paper airplane", "paper aeroplane", "submit", "invite", "invitation"]], ["server-crash", ["cloud", "storage", "problem", "error"]], ["settings", ["cog", "cogwheel", "gear", "pinion", "sprocket", "settings", "configuration", "preferences"]], ["settings-2", ["cog", "cogwheel", "gear", "pinion", "sprocket", "settings", "configuration", "preferences"]], ["shapes", ["triangle", "equilateral", "square", "circle", "classification", "different", "collection", "toy"]], ["share-2", ["network", "connections"]], ["shield", ["shield", "privacy", "safeguard", "security", "cybersecurity", "secure", "safety", "protection"]], ["shield-alert", []], ["shield-check", ["shield", "privacy", "safeguard", "security", "cybersecurity", "secure", "safety", "protection"]], ["shirt", ["t-shirt", "shopping", "store", "clothing", "clothes"]], ["shopping-bag", ["ecommerce", "cart", "purchase", "store"]], ["shopping-cart", ["trolley", "cart", "basket", "e-commerce", "store", "purchase", "products", "items"]], ["sliders-horizontal", ["settings", "filters", "controls"]], ["smartphone", ["phone", "cellphone", "device", "mobile", "screen", "display", "touchscreen", "portable"]], ["smile", []], ["smile-plus", []], ["snowflake", ["cold", "weather", "freeze", "snow", "winter"]], ["sofa", ["armchair", "furniture", "leisure", "lounge", "loveseat", "couch"]], ["sparkles", ["sparkle", "magic", "ai", "stars", "glitter", "shimmer", "twinkle", "shine"]], ["sprout", ["eco", "green", "growth", "leaf", "nature", "plant", "seed", "spring"]], ["square-kanban", ["projects", "manage", "overview", "board", "tickets", "issues", "roadmap", "plan"]], ["square-pen", ["edit", "modify", "update", "revise", "amend", "create", "change", "write"]], ["star", ["starred", "featured", "favorite", "favourite", "save", "wishlist", "bookmark", "highlight"]], ["sticky-note", ["post-it", "comment", "annotation", "reaction", "memo", "reminder", "todo", "task"]], ["store", ["shop", "supermarket", "stand", "boutique", "building", "sell", "selling", "merchant"]], ["strikethrough", ["alphabet", "character", "text", "font", "typography", "minus", "remove", "delete"]], ["sun", ["brightness", "weather", "light", "summer"]], ["swatch-book", ["colors", "colours", "swatches", "pantone", "shades", "tint", "hue", "saturation"]], ["table", ["spreadsheet", "grid", "csv", "xls", "xlsx", "excel"]], ["table-2", ["spreadsheet", "grid", "csv", "xls", "xlsx", "excel"]], ["tablet", ["device", "mobile", "screen", "display", "touchscreen", "portable", "responsive"]], ["tag", ["label", "badge", "ticket", "mark", "sell", "selling", "promotion", "promo"]], ["target", ["logo", "bullseye", "deadline", "projects", "overview", "work", "productivity", "result"]], ["terminal", ["coding", "programming", "development", "developer", "dev", "code", "command line", "prompt"]], ["text", []], ["text-cursor-input", ["select"]], ["thumbs-down", ["dislike", "bad", "emotion"]], ["thumbs-up", ["like", "good", "emotion", "recommend", "recommendation"]], ["timer", ["clock", "time", "hour", "minute", "second", "timestamp", "timer", "duration"]], ["trash-2", []], ["trending-down", ["diagram", "graph", "visualization", "data", "analytics", "analysis", "statistics", "presentation"]], ["trending-up", ["diagram", "graph", "visualization", "data", "analytics", "analysis", "statistics", "presentation"]], ["triangle-alert", []], ["trophy", ["prize", "sports", "winner", "achievement", "award", "champion", "celebration", "victory"]], ["truck", ["delivery", "van", "shipping", "haulage", "lorry"]], ["type", ["alphabet", "character", "text", "font", "typography"]], ["underline", ["alphabet", "character", "text", "font", "typography", "format"]], ["undo-2", ["redo", "rerun", "history", "back", "return", "reverse", "revert", "direction"]], ["upload", ["file"]], ["user", ["user", "people", "identity", "individual", "personal", "person", "account", "contact"]], ["user-check", ["user", "people", "identity", "individual", "personal", "person", "account", "contact"]], ["user-cog", ["user", "people", "identity", "individual", "personal", "person", "account", "contact"]], ["user-minus", ["user", "people", "identity", "individual", "personal", "person", "account", "contact"]], ["user-plus", ["user", "people", "identity", "individual", "personal", "person", "account", "contact"]], ["user-round", ["user", "people", "identity", "individual", "personal", "person", "account", "contact"]], ["user-round-check", ["user", "people", "identity", "individual", "personal", "person", "account", "contact"]], ["user-round-cog", ["user", "people", "identity", "individual", "personal", "person", "account", "contact"]], ["users", ["user", "people", "identity", "individual", "personal", "person", "account", "contact"]], ["users-round", ["user", "people", "identity", "individual", "personal", "person", "account", "contact"]], ["utensils", ["fork", "knife", "cutlery", "flatware", "tableware", "silverware", "food", "restaurant"]], ["video", ["camera", "movie", "film", "recording", "motion picture", "camcorder", "reel"]], ["volume-2", ["music", "sound", "mute", "speaker"]], ["volume-x", ["music", "sound", "mute", "speaker"]], ["wallet", ["money", "finance", "pocket", "budget"]], ["warehouse", ["storage", "storehouse", "depot", "depository", "repository", "stockroom", "logistics", "building"]], ["webhook", ["push", "api", "interface", "callback"]], ["wrench", ["account", "settings", "spanner", "diy", "toolbox", "build", "construction"]], ["x", ["alphabet", "character", "text", "font", "typography", "x", "remove", "delete"]], ["zap", ["flash", "camera", "lightning", "electricity", "energy", "power", "quick", "thunder"]], ["zoom-in", ["plus", "add", "new", "create", "+", "increase", "increment", "extra"]], ["zoom-out", ["minus", "remove", "delete", "cancel", "erase", "subtract", "reduce", "clear"]]];
  var LUCIDE = 2151;

  // src/js/pages/icons.js
  var { dom, charts: C, shapes, toast, initTips } = window.Ombri;
  var { $, $$, html, render, fmt, raw } = dom;
  var KEY = "ombri.icons";
  var store = {
    get(name, fallback) {
      try {
        return JSON.parse(localStorage.getItem(`${KEY}.${name}`)) ?? fallback;
      } catch {
        return fallback;
      }
    },
    set(name, value) {
      try {
        localStorage.setItem(`${KEY}.${name}`, JSON.stringify(value));
      } catch {
      }
    }
  };
  var OWN = ICONS.map(([name, tags]) => ({ name, tags }));
  var IN = new Set(OWN.map((i) => i.name));
  var LIB = null;
  var SETS = { ombri: OWN, all: [] };
  var prefix = (name) => IN.has(name) && state.set === "ombri" ? "i" : LIB ? "lu" : "i";
  var CATS = [
    ["people", "People", /\b(user|users|contact|baby|person|handshake|accessibility|hand|smile|frown|meh|laugh|angry|annoyed|venetian)/],
    [
      "comms",
      "Messages",
      /\b(mail|message|messages|phone|send|inbox|at|megaphone|bell|reply|forward|voicemail|rss|radio|podcast|speech|quote|share)/
    ],
    [
      "commerce",
      "Shop and money",
      /\b(shopping|store|credit|wallet|banknote|receipt|tag|tags|gift|dollar|euro|pound|coins|piggy|package|truck|warehouse|barcode|qr|badge|percent|ticket|landmark|bitcoin|handbag|shirt|gem)/
    ],
    [
      "files",
      "Files",
      /\b(file|files|folder|folders|archive|clipboard|paperclip|book|books|notebook|sticky|scroll|library|newspaper|save|import|download|upload)/
    ],
    [
      "charts",
      "Charts and data",
      /\b(chart|gauge|trending|activity|database|sigma|kanban|chart-no-axes|pie|presentation|server|hard|cpu|binary|braces|variable)/
    ],
    [
      "text",
      "Text and layout",
      /\b(layout|panel|panels|columns|rows|grid|align|text|type|heading|bold|italic|underline|list|pilcrow|strikethrough|table|indent|wrap|space|square-split|between|letter|case|baseline|subscript|superscript|remove-formatting|whole|signature)/
    ],
    [
      "media",
      "Media",
      /\b(image|images|camera|video|film|music|play|pause|mic|volume|headphones|tv|clapperboard|disc|cassette|radio|youtube|aperture|focus|scan|gallery|airplay|cast|shuffle|skip|rewind|fast|repeat|audio)/
    ],
    [
      "devices",
      "Devices",
      /\b(monitor|laptop|smartphone|tablet|keyboard|mouse|printer|plug|battery|watch|router|usb|bluetooth|wifi|signal|cable|webcam|gamepad|joystick|tv|computer|memory|touchpad|power)/
    ],
    ["security", "Security", /\b(lock|shield|key|fingerprint|eye|scan|siren|bug|ban|vault|id|log)/],
    ["time", "Time and dates", /\b(calendar|clock|timer|hourglass|history|alarm|watch|stopwatch|sunrise|sunset)/],
    [
      "nature",
      "Weather and nature",
      /\b(sun|moon|cloud|clouds|snowflake|flame|flower|sprout|leaf|tree|trees|droplet|droplets|wind|umbrella|zap|rainbow|thermometer|waves|mountain|bird|cat|dog|fish|rabbit|bug|squirrel|turtle|shell|feather|paw|bone|cherry|apple|carrot|citrus|grape|banana|egg|wheat|vegan|tornado|haze|earth|globe|planet|orbit)/
    ],
    [
      "travel",
      "Places and travel",
      /\b(map|compass|plane|car|bus|train|ship|bike|house|home|building|buildings|hotel|flag|navigation|tent|caravan|fuel|parking|route|signpost|milestone|locate|anchor|sailboat|tram|truck|footprints|school|hospital|church|castle|store|factory|warehouse|landmark|ambulance|rocket)/
    ],
    [
      "tools",
      "Tools and settings",
      /\b(settings|wrench|hammer|sliders|toggle|filter|search|zoom|pen|pencil|pipette|palette|brush|paintbrush|scissors|code|terminal|git|github|gitlab|webhook|construction|ruler|cog|drill|axe|shovel|pickaxe|bolt|nut|magnet|wand|eraser|highlighter|crop|crosshair|square-pen|blocks|puzzle|component|plug-zap|cable|workflow)/
    ],
    [
      "arrows",
      "Arrows",
      /\b(arrow|arrows|chevron|chevrons|corner|move|undo|redo|refresh|rotate|repeat|iteration|redo-dot|forward|expand|shrink|maximize|minimize|fold|unfold|split|merge|replace|switch|between-horizontal|log-in|log-out|external)/
    ],
    [
      "shapes",
      "Shapes and signs",
      /\b(circle|square|triangle|octagon|star|heart|hexagon|diamond|shapes|check|x|plus|minus|info|alert|help|asterisk|hash|equal|divide|slash|dot|cone|cylinder|pentagon|spade|club|ellipsis|badge)/
    ]
  ];
  var catOf = (name) => (CATS.find(([, , re]) => re.test(name.replace(/-/g, " "))) || ["other"])[0];
  var LABEL = Object.fromEntries([...CATS.map(([k, l]) => [k, l]), ["other", "Other"]]);
  var DEFAULT_STYLE = { size: "24", weight: "1.75", col: "ink", tile: "none", view: "grid" };
  var state = {
    set: "ombri",
    q: "",
    cat: "all",
    sel: "house",
    fmt: "html",
    limit: 240,
    ...DEFAULT_STYLE,
    ...store.get("style", {})
  };
  var stars = new Set(store.get("stars", []));
  var recent = store.get("recent", []);
  var PAGE = 240;
  var grid = $("#icGrid");
  var bento = grid.closest(".bento");
  var tagsOf = (name) => state.set === "all" && LIB ? LIB.tags[name] || [] : OWN.find((i) => i.name === name)?.tags || LIB?.tags[name] || [];
  function score(item, q) {
    if (!q) return 1;
    const words = q.split(/\s+/).filter(Boolean);
    let total = 0;
    for (const w of words) {
      if (item.name === w) total += 10;
      else if (item.name.startsWith(w)) total += 6;
      else if (item.name.includes(w)) total += 4;
      else if (item.tags.some((t) => t === w)) total += 3;
      else if (item.tags.some((t) => t.includes(w))) total += 1;
      else return 0;
    }
    return total;
  }
  function matches() {
    const q = state.q.trim().toLowerCase();
    return SETS[state.set].map((it) => ({ it, s: score(it, q) })).filter(({ it, s }) => s && (state.cat === "all" || (state.cat === "star" ? stars.has(it.name) : catOf(it.name) === state.cat))).sort((a, b) => b.s - a.s || a.it.name.localeCompare(b.it.name)).map(({ it }) => it);
  }
  function marked(name) {
    const words = state.q.trim().toLowerCase().split(/\s+/).filter((w) => w && name.includes(w));
    if (!words.length) return name;
    const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
    return html`${name.split(re).map((part, i) => i % 2 ? html`<mark>${part}</mark>` : part)}`;
  }
  var glyph = (name, pre = prefix(name)) => html`<svg aria-hidden="true"><use href="#${pre}-${name}"></use></svg>`;
  function drawCats() {
    const pool = SETS[state.set];
    const counts = {};
    pool.forEach((it) => counts[catOf(it.name)] = (counts[catOf(it.name)] || 0) + 1);
    const chips = [
      ["all", "All", pool.length],
      ["star", "Starred", pool.filter((it) => stars.has(it.name)).length],
      ...[...CATS.map(([k]) => k), "other"].filter((k) => counts[k]).map((k) => [k, LABEL[k], counts[k]])
    ];
    render(
      $("#icCats"),
      html`${chips.map(
        ([k, label, n]) => html`<button type="button" class="app-chip" data-cat="${k}" aria-pressed="${String(state.cat === k)}">
          ${label}<small>${fmt(n)}</small>
        </button>`
      )}`
    );
  }
  function drawGrid() {
    const list = matches();
    const shown = list.slice(0, state.limit);
    const total = SETS[state.set].length;
    render($("#icCount"), list.length === total ? `${fmt(total)} icons` : `${fmt(list.length)} of ${fmt(total)}`);
    if (!list.length) {
      render(
        grid,
        html`<div class="empty ic-empty">
        <span class="empty-pic" data-scene="search"></span>
        <b>No icon matches “${state.q || LABEL[state.cat] || "Starred"}”</b>
        <p>
          ${state.set === "ombri" ? `Try other words, or look in all ${fmt(LUCIDE)} Lucide icons.` : state.cat === "star" ? "Star an icon in its panel to keep it here." : "Try other words, or clear the category."}
        </p>
        <div class="cp-row">
          ${state.set === "ombri" ? html`<button type="button" class="btn btn-accent btn-sm" data-go-all>Search all of Lucide</button>` : ""}
          <button type="button" class="btn btn-neutral btn-sm" data-clear>Clear search</button>
        </div>
      </div>`
      );
      shapes.apply(grid);
    } else {
      render(
        grid,
        html`${shown.map(
          (it) => html`<button
            type="button"
            class="ic-t${stars.has(it.name) ? " is-star" : ""}"
            data-name="${it.name}"
            aria-current="${String(state.sel === it.name)}"
            aria-label="${it.name}${stars.has(it.name) ? ", starred" : ""}"
          >
            <span class="ic-g" ${state.tile === "shape" ? raw(' data-shape="cookie"') : ""}>${glyph(it.name)}</span>
            <span class="ic-n">${marked(it.name)}</span>
            <span class="ic-k">${it.tags.join(", ")}</span>
          </button>`
        )}`
      );
      if (state.tile === "shape") shapes.apply(grid);
    }
    const more = list.length - shown.length;
    $("#icMoreWrap").hidden = more <= 0;
    if (more > 0) render($("#icMore"), `Show ${fmt(Math.min(more, PAGE))} more of ${fmt(more)}`);
  }
  function applyStyle() {
    grid.style.setProperty("--ic-size", `${state.size}px`);
    bento.style.setProperty("--ico-sw", state.weight);
    grid.dataset.col = state.col;
    grid.dataset.tile = state.tile;
    grid.dataset.view = state.view;
    $("#icPv").dataset.col = state.col;
    $$(".view-sw button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
    $(`#icSize input[value="${state.size}"]`).checked = true;
    $(`#icCol input[value="${state.col}"]`).checked = true;
    $(`#icTile input[value="${state.tile}"]`).checked = true;
    const w = $("#icW");
    w.value = state.weight;
    $("#icWOut").value = Number(state.weight).toFixed(2);
    store.set("style", { size: state.size, weight: state.weight, col: state.col, tile: state.tile, view: state.view });
  }
  function svgText(name) {
    const sym = document.getElementById(`${prefix(name)}-${name}`) || document.getElementById(`i-${name}`) || document.getElementById(`lu-${name}`);
    const inner = sym ? sym.querySelector("g").innerHTML.replace(/\s*xmlns="[^"]*"/g, "") : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${state.weight}" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  }
  function codeFor(name) {
    if (state.fmt === "js")
      return `// in a page script, with Ombri's shared script loaded
const { icon } = window.Ombri.dom;
icon('${name}');      // 16px, class "ico-sm"
icon('${name}', ''); // 20px, class "ico"`;
    if (state.fmt === "svg")
      return svgText(name).replace(/></g, ">\n  <").replace(/\n {2}<\/svg>/, "\n</svg>");
    return `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  }
  function nearOf(name) {
    const head = name.split("-")[0];
    const mine = new Set(tagsOf(name));
    return SETS[state.set].filter((it) => it.name !== name).map((it) => ({ it, s: (it.name.split("-")[0] === head ? 3 : 0) + it.tags.filter((t) => mine.has(t)).length })).filter((x) => x.s >= 2).sort((a, b) => b.s - a.s).slice(0, 12).map((x) => x.it.name);
  }
  function drawDetail() {
    const name = state.sel;
    const pre = prefix(name);
    render($("#icPv"), glyph(name, pre));
    render($("#icName"), name);
    render(
      $("#icIn"),
      IN.has(name) ? "In Ombri\u2019s sprite, ready to use on any page." : "Not in the sprite yet. The build adds it the first time a page uses it."
    );
    const star = $("#icStar");
    star.setAttribute("aria-pressed", String(stars.has(name)));
    star.setAttribute("aria-label", stars.has(name) ? "Remove the star" : "Star this icon");
    render(
      $("#icSizes"),
      html`${[16, 20, 24, 32, 48].map(
        (s) => html`<figure>
          <svg width="${s}" height="${s}"><use href="#${pre}-${name}"></use></svg>
          <figcaption>${s}</figcaption>
        </figure>`
      )}`
    );
    const tags = tagsOf(name);
    render(
      $("#icTags"),
      tags.length ? html`${tags.map((t) => html`<button type="button" class="app-chip" data-tag="${t}">${t}</button>`)}` : html`<p>No search words for this one.</p>`
    );
    render($("#icCode code"), codeFor(name));
    const near = nearOf(name);
    render(
      $("#icNear"),
      near.length ? html`${near.map((n) => html`<button type="button" data-name="${n}" aria-label="${n}" data-bs-toggle="tooltip" data-bs-title="${n}">${glyph(n)}</button>`)}` : html`<p class="ic-in">Nothing close in this set.</p>`
    );
    initTips($("#icNear"));
  }
  function pick(name, open = false) {
    state.sel = name;
    $$(".ic-t", grid).forEach((t) => t.setAttribute("aria-current", String(t.dataset.name === name)));
    drawDetail();
    if (open && window.matchMedia("(width < 1200px)").matches) window.bootstrap.Offcanvas.getOrCreateInstance($("#icSide")).show();
  }
  function drawShelves() {
    const chip = (n) => html`<button type="button" data-name="${n}">${glyph(n, IN.has(n) ? "i" : "lu")}${n}</button>`;
    const known = (n) => IN.has(n) || LIB;
    const st = [...stars].filter(known);
    render($("#icStars"), st.length ? html`${st.map(chip)}` : html`<p>No starred icons yet. Use the star in an icon’s panel.</p>`);
    $("#icStarCopy").disabled = !stars.size;
    const rc = recent.filter(known);
    render($("#icRecent"), rc.length ? html`${rc.map(chip)}` : html`<p>Nothing copied yet.</p>`);
    $("#icRecentClear").disabled = !recent.length;
  }
  async function copy(text, say) {
    try {
      await navigator.clipboard.writeText(text);
      toast(say);
    } catch {
      toast("Copying was blocked by the browser. Select the code and copy it by hand.");
    }
  }
  function remember(name) {
    recent = [name, ...recent.filter((n) => n !== name)].slice(0, 12);
    store.set("recent", recent);
    drawShelves();
  }
  var loading = null;
  function loadLibrary() {
    if (LIB) return Promise.resolve();
    if (loading) return loading;
    render($("#icSetNote"), `Loading all ${fmt(LUCIDE)} Lucide icons\u2026`);
    loading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "js/icons-library.min.js";
      s.onload = () => {
        const lib = window.OmbriIconLibrary;
        const sprite = new DOMParser().parseFromString(lib.sprite, "image/svg+xml").documentElement;
        document.body.insertBefore(document.importNode(sprite, true), document.body.firstChild);
        LIB = lib;
        SETS.all = lib.names.map((name) => ({ name, tags: lib.tags[name] || [] }));
        render($("#icAllN"), fmt(SETS.all.length));
        resolve();
      };
      s.onerror = () => {
        loading = null;
        reject(new Error("library"));
      };
      document.body.append(s);
    });
    return loading;
  }
  function refresh(resetLimit = true) {
    if (resetLimit) state.limit = PAGE;
    drawCats();
    drawGrid();
  }
  function setNote() {
    render(
      $("#icSetNote"),
      state.set === "ombri" ? `${fmt(OWN.length)} icons ship in js/icons.min.js. The build adds any other Lucide icon a page names.` : "Every Lucide icon. Ones not in Ombri yet are added by the build when a page uses them."
    );
  }
  render($("#icSetN"), fmt(OWN.length));
  render($("#icAllN"), fmt(LUCIDE));
  var moveInd = C.tabs($("#icSet"), async (r) => {
    if (r === "all") {
      try {
        await loadLibrary();
      } catch {
        render($("#icSetNote"), "The full library could not load. Check that js/icons-library.min.js is next to this page.");
        return;
      }
    }
    state.set = r;
    state.cat = "all";
    setNote();
    refresh();
    drawShelves();
  });
  window.addEventListener("resize", moveInd);
  var typing = 0;
  $("#icQ").addEventListener("input", (e) => {
    clearTimeout(typing);
    typing = setTimeout(() => {
      state.q = e.target.value;
      refresh();
    }, 120);
  });
  $("#icCats").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    state.cat = b.dataset.cat;
    refresh();
  });
  grid.addEventListener("click", (e) => {
    const t = e.target.closest(".ic-t");
    if (t) return pick(t.dataset.name, true);
    if (e.target.closest("[data-clear]")) {
      $("#icQ").value = "";
      state.q = "";
      state.cat = "all";
      refresh();
    }
    if (e.target.closest("[data-go-all]")) $('#icSet button[data-r="all"]').click();
  });
  grid.addEventListener("keydown", (e) => {
    const t = e.target.closest(".ic-t");
    if (!t || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    const tiles = $$(".ic-t", grid);
    const i = tiles.indexOf(t);
    const cols = state.view === "list" ? 1 : Math.max(1, Math.round(grid.clientWidth / t.offsetWidth));
    const rtl = document.documentElement.dir === "rtl";
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
    const to = e.key === "Home" ? 0 : e.key === "End" ? tiles.length - 1 : Math.min(tiles.length - 1, Math.max(0, i + step));
    e.preventDefault();
    tiles[to].focus();
  });
  $("#icMore").addEventListener("click", () => {
    const first = state.limit;
    state.limit += PAGE;
    drawGrid();
    $$(".ic-t", grid)[first]?.focus();
  });
  $$(".view-sw button").forEach(
    (b) => b.addEventListener("click", () => {
      state.view = b.dataset.view;
      applyStyle();
    })
  );
  $("#icSize").addEventListener("change", (e) => {
    state.size = e.target.value;
    applyStyle();
    if (state.tile === "shape") shapes.apply(grid);
  });
  $("#icW").addEventListener("input", (e) => {
    state.weight = e.target.value;
    applyStyle();
  });
  $("#icW").addEventListener("change", () => drawDetail());
  $("#icCol").addEventListener("change", (e) => {
    state.col = e.target.value;
    applyStyle();
  });
  $("#icTile").addEventListener("change", (e) => {
    state.tile = e.target.value;
    applyStyle();
    drawGrid();
  });
  $("#icReset").addEventListener("click", () => {
    Object.assign(state, DEFAULT_STYLE);
    applyStyle();
    drawGrid();
    toast("Icon style back to the defaults");
  });
  $("#icFmt").addEventListener("change", (e) => {
    state.fmt = e.target.value;
    render($("#icCode code"), codeFor(state.sel));
  });
  $("#icCopy").addEventListener("click", () => {
    copy(codeFor(state.sel), `Code for ${state.sel} copied`);
    remember(state.sel);
  });
  $("#icCopyName").addEventListener("click", () => copy(state.sel, `\u201C${state.sel}\u201D copied`));
  $("#icSave").addEventListener("click", () => {
    const url = URL.createObjectURL(new Blob([`${svgText(state.sel)}
`], { type: "image/svg+xml" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `${state.sel}.svg` });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
    toast(`${state.sel}.svg saved`);
  });
  $("#icStar").addEventListener("click", () => {
    const name = state.sel;
    const on = !stars.has(name);
    if (on) stars.add(name);
    else stars.delete(name);
    store.set("stars", [...stars]);
    drawDetail();
    drawCats();
    $$(`.ic-t[data-name="${name}"]`, grid).forEach((t) => t.classList.toggle("is-star", on));
    drawShelves();
    toast(on ? `${name} starred` : `Star taken off ${name}`, {
      undo: () => {
        if (on) stars.delete(name);
        else stars.add(name);
        store.set("stars", [...stars]);
        drawDetail();
        refresh(false);
        drawShelves();
      }
    });
  });
  $("#icTags").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tag]");
    if (!b) return;
    $("#icQ").value = b.dataset.tag;
    state.q = b.dataset.tag;
    state.cat = "all";
    refresh();
    $("#icQ").scrollIntoView({ block: "center", behavior: "smooth" });
  });
  $("#icNear").addEventListener("click", (e) => {
    const b = e.target.closest("[data-name]");
    if (b) pick(b.dataset.name);
  });
  ["#icStars", "#icRecent"].forEach(
    (sel) => $(sel).addEventListener("click", (e) => {
      const b = e.target.closest("[data-name]");
      if (!b) return;
      pick(b.dataset.name, true);
      if (window.matchMedia("(width >= 1200px)").matches) $("#icSide").scrollIntoView({ block: "nearest", behavior: "smooth" });
    })
  );
  $("#icStarCopy").addEventListener(
    "click",
    () => copy([...stars].join("\n"), `${stars.size === 1 ? "1 name" : `${stars.size} names`} copied`)
  );
  $("#icRecentClear").addEventListener("click", () => {
    const before = recent;
    recent = [];
    store.set("recent", recent);
    drawShelves();
    toast("Recently copied cleared", {
      undo: () => {
        recent = before;
        store.set("recent", recent);
        drawShelves();
      }
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.target.closest("input, textarea, select, [contenteditable]")) return;
    e.preventDefault();
    $("#icQ").focus();
  });
  applyStyle();
  setNote();
  refresh();
  drawDetail();
  drawShelves();
})();
