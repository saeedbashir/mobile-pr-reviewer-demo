import Foundation
import Combine

final class ProfileViewModel: ObservableObject {
    @Published private(set) var name = ""
    @Published private(set) var isOnline = false

    private let api: ProfileAPI

    init(api: ProfileAPI) {
        self.api = api
    }

    func reload() {
        Task { @MainActor in
            name = (try? await api.fetchName()) ?? ""
        }
    }
}

protocol ProfileAPI {
    func fetchName() async throws -> String
}
